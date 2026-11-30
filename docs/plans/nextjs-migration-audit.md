# VÉRON — Next.js Migration Audit

- **Branch audited:** `feature/nextjs-architecture` @ `84d8283` (clean working tree)
- **Migration branch (revision 2):** `feature/nextjs-migration` @ `439a4c4` (= `staging` = `origin/staging`, merge of PR #2). Its tree is **identical** to `84d8283` (`git diff 84d8283 439a4c4` is empty), so every finding below applies unchanged.
- **Audit date:** 2026-11-30 · **Revision 2:** 2026-11-30, after review. Changes: F-20 rewritten with verified version evidence, F-24 resolved, F-26 made conditional. See §10.
- **Scope:** Read-only audit. No application source, configuration, dependency, Git or Vercel setting was changed. The only files written are this document and [`nextjs-migration-plan.md`](nextjs-migration-plan.md).
- **Verification run during audit:** `npm run lint` (`tsc --noEmit`) passes on Node 22.22.0. `npm run build` was **not** re-run, because `vite build` empties `dist/`. The last recorded build passed (27 modules, JS 323 kB / 92 kB gzip, CSS 48 kB / 8 kB gzip; see [`phase-01-audit.md`](../audit/phase-01-audit.md)).
- **Companion document:** [`nextjs-migration-plan.md`](nextjs-migration-plan.md) contains the target architecture, phased execution plan and testing strategy.

---

## 1. Executive summary

VÉRON is a **single-page, client-rendered React 19 storefront** with no router, no server code, no network calls, no environment variables and no storage. All state lives in `src/App.tsx` and flows down as props. Every image is a local WebP under `public/images/` referenced by root-relative URL.

That makes the Next.js migration **low-risk and mostly mechanical**:

- **No blocking incompatibilities.** Every `window` / `document` access is inside an effect or an event handler, so server rendering will not crash. There is no `Date.now()`, `Math.random()` or locale formatting during render, so no hydration mismatch is expected from the current code.
- **Vite coupling is shallow.** It is limited to `vite.config.ts`, `index.html`, `src/main.tsx`, `types: ["vite/client"]` in `tsconfig.json`, and the `@tailwindcss/vite` plugin. No source file uses `import.meta.env`, `?url` / `?raw` imports, `import.meta.glob` or the `@/` alias.
- **Tailwind v4 ports verbatim.** `src/index.css` can be copied unchanged into `app/globals.css` and compiled by `@tailwindcss/postcss`.
- **All 10 components are client components today.** Each one uses state, effects, event handlers or `document`. The parity migration should keep them that way; Server Components bring little benefit until real routes and a database arrive.

The main risks are **visual-parity risks, not functional ones**: CSS and font load order, image fallback behaviour under server rendering, QA scripts that hard-code `#root`, a TypeScript 7 / tooling compatibility question, and the Vercel framework preset.

**Key migration blockers (must be decided before implementation):**

1. **TypeScript 7 compatibility** (F-20). **Resolved in revision 2:** pin TypeScript **6.0.3**, keep build-time type checking on, no `ignoreBuildErrors`.
2. **Vercel framework preset** (F-24). **Resolved in revision 2:** a branch-scoped `vercel.json` with `"framework": "nextjs"`; no dashboard changes.
3. **QA tooling selectors** depend on `#root` (F-26). The plan adds an unstyled `<div id="root">` wrapper, **kept only if** M2/M3 confirm it changes no layout and every QA selector still matches.

None of these needs code in the storefront itself.

---

## 2. Repository inventory (actual state at `84d8283`)

### 2.1 Tooling and configuration

| File | Finding |
|---|---|
| `package.json` | Name `react-example` (AI Studio boilerplate). Scripts: `dev` = `vite --port=3000 --host=0.0.0.0`, `build` = `vite build`, `preview`, `clean` = `rm -rf dist server.js` (not portable to Windows; `server.js` doesn't exist), `lint` = `tsc --noEmit` (type check, not lint). |
| `package-lock.json` | Resolved versions: react / react-dom 19.3.1, vite 8.4.0, @vitejs/plugin-react 6.3.0, tailwindcss + @tailwindcss/vite 4.3.5, typescript **7.0.2**, motion 12.43.0, lucide-react 0.546.0, @google/genai 2.32.0, express 4.22.3, dotenv 17.4.2, tsx 4.23.15, autoprefixer 10.7.1. |
| `vite.config.ts` | React + Tailwind plugins. A custom `copy-unbundled-src-assets` plugin copies `src/assets/` (which **does not exist**) into `dist/`. `@` alias → repo root. AI Studio `DISABLE_HMR` handling. |
| `tsconfig.json` | `moduleResolution: bundler`, `jsx: react-jsx`, `types: ["vite/client"]`, `allowImportingTsExtensions`, `noEmit`. **No `strict`.** AI Studio leftovers: `experimentalDecorators`, `useDefineForClassFields: false`, `allowJs`. `paths: { "@/*": ["./*"] }` (unused in `src/`). |
| `index.html` | `<html lang="en" class="scroll-smooth">`. Title, description, `og:title`, `og:description`, `og:type`, `twitter:card` (no `og:image`, no favicon). Google Fonts `<link>`s: Playfair (variable, `opsz` 5–1200, ital, 400–700), Poppins 300/400/500/600, Red Hat Mono 400/500 (`display=swap`), Material Symbols Outlined (`display=block`). Body classes: `bg-light-surface text-light-on-surface font-body antialiased selection:bg-light-primary selection:text-light-on-primary`. Mount node `<div id="root">`. |
| `src/main.tsx` | `createRoot(document.getElementById('root')!).render(<App />)`. **No `<StrictMode>`.** Imports `./App.tsx` with its extension. |
| `src/index.css` | `@import "tailwindcss"` + one `@theme` block (colours, radius, spacing, fonts, 16 type scales, motion durations and easings) + plain CSS for `.material-symbols-outlined`, `.perspective-stage`, `.tilt-surface`, and the hero slide / copy transition classes inside `@media (prefers-reduced-motion: no-preference)`. |
| `.env.example` | Only `GEMINI_API_KEY` and `APP_URL`, both AI Studio leftovers. **No `.env` exists and no code reads env vars.** |
| `metadata.json` | AI Studio applet metadata; not used by the app. |
| `.gitignore` | Already ignores `.next/`, `out/`, `dist/`, `.vercel/`, `.env*`, Playwright output. Ready for Next.js. |
| `.github/workflows/ci.yml` | One `verify` job on push/PR to `main` and `staging`: `actions/checkout@v7`, `actions/setup-node@v7` (Node 22, npm cache) → `npm ci` → `npm run lint` → `npm run build`. |
| Vercel | **No `vercel.json` and no `.vercel/` in the repo.** The framework preset and output directory live in the Vercel dashboard and could not be inspected from the repository. |
| `README.md` | AI Studio boilerplate ("Run and deploy your AI Studio app", `GEMINI_API_KEY`). |
| `design/` | Stitch HTML export (`V_RON___Contemporary_Fashion_Flagship.html`) and `prompt.txt`. Reference only; not part of the build. |

### 2.2 Application source

| File | Lines | Role | Browser APIs / effects |
|---|---|---|---|
| `src/App.tsx` | 317 | Root. Owns 17 `useState` hooks: active section, category, capsule, show-all, currency, bag (seeded with 2 items), wishlist (seeded with 1), orders (seeded with 1), 4 drawer/modal flags, selected product, selected look, support article, toast. | `useEffect`: scroll listener (`window.scrollY`, `document.getElementById`, `offsetTop`) for the active nav section; `keydown` listener for Escape (closes every overlay); toast `window.setTimeout` (2.6 s). |
| `src/components/Navbar.tsx` | 305 | Sticky header, desktop nav links, centred wordmark, search / account / wishlist / bag buttons, mobile menu toggle. | `document.getElementById(...).scrollIntoView` in click handlers. Local `mobileOpen` state. |
| `src/components/HeroCampaign.tsx` | 269 | 3-slide campaign: auto-advance every 5.5 s, pause on hover or toggle, tabs, prev/next, copy fade, progress bar, pointer-driven SVG ring tilt. | `window.setInterval`, `window.setTimeout`, `getBoundingClientRect`, `scrollIntoView`. **Side effects inside a `setState` updater** (lines 28–37). |
| `src/components/CollectionsSection.tsx` | 149 | Asymmetric editorial grid: Women / Men / New Arrivals cards; selecting one sets the category and scrolls to `#featured`. | `document.getElementById` in handler. |
| `src/components/FeaturedCatalog.tsx` | 258 | Category filter tabs, capsule chip, show-all toggle, 4-column product grid, hover alt-image crossfade, per-card swatches, wishlist toggle, Quick Add. | None beyond React state. |
| `src/components/BrandStorySection.tsx` | 64 | Image, provenance card, manifesto and CTA that scrolls to `#immersive-3d`. | `document.getElementById` in handler. |
| `src/components/Atelier3DSection.tsx` | 185 | Pointer-driven CSS 3D tilt stage, 3 material finishes (CSS filters + gradient overlay + optional SVG mesh), spec readouts. | `getBoundingClientRect` in pointer handler. |
| `src/components/TrendingAndSocial.tsx` | 171 | Trending capsule cards (set capsule filter + scroll), "Seen in Motion" lookbook grid (opens Lookbook modal), newsletter form (local success state only). | `document.getElementById` in handler. |
| `src/components/Footer.tsx` | 224 | Navigation links, support links (open Support modal), currency `<select>` (USD / EUR / KRW), static © 2026 line. | `document.getElementById` in handler. |
| `src/components/DrawersAndModals.tsx` | 1,074 | `BagDrawer` (bag → checkout form → confirmation), `ProductModal` (colour, size, Front/Detail views, add to bag, wishlist), `SearchModal` (client-side filter over `PRODUCTS`), `WishlistDrawer`, `AccountDrawer` (order history), `LookbookModal`, `SupportModal`. All render inline as `fixed` overlays with `role="dialog" aria-modal="true"`; no portals. | `window.setTimeout` in a `BagDrawer` effect; `Math.random()` for the order number **inside the submit handler**; hard-coded date `'Nov 28, 2026'`; `autoFocus` on the search input. |
| `src/components/ResilientImage.tsx` | 52 | `<img referrerPolicy="no-referrer" onError>` that swaps to a branded placeholder (`div[role=img]`) on error. | `onError` handler. |
| `src/data/veronData.ts` | 462 | Types; `CURRENCY_CONFIG` + `formatPrice`; `HERO_SLIDES` (3); `COLLECTION_IMAGES` (5); `PRODUCTS` (6, each with primary + detail image and swatches that hold Tailwind class strings); `MATERIAL_FINISHES` (3, Tailwind filter/gradient class strings); `TRENDING_CAPSULES` (3); `SOCIAL_LOOKS` (4); `SUPPORT_ARTICLES`. | None. Pure data. |

**Not present:** custom hooks, a router, Context providers, `localStorage` / `sessionStorage`, `fetch`, `import.meta.env`, `process.env`, portals, `<StrictMode>`, unit/e2e test frameworks, ESLint, Prettier.

### 2.3 Assets

- **24 WebP files + `CREDITS.md`** under `public/images/` (1.5 MB on disk): 3 hero, 3 collections, 1 brand story, 1 atelier sculpture (alpha), 4 lookbook, 12 product (primary + detail × 6).
- Native sizes recorded in `CREDITS.md` for P01–P17: products 896×1200, brand story 1131×848, atelier 1024×1024 (alpha), lookbook 1024×1024. Hero and collection dimensions are not recorded there and should be captured before any `next/image` work.
- Every reference is a root-relative string in `veronData.ts` (`/images/...`). There are **no remote image URLs left in `src/`**; the hot-linked AI Studio URLs called out in Phase 01 were removed in `84d8283`.
- **No favicon.** The integration report logs the `/favicon.ico` 404 as the only failed request.

### 2.4 QA tooling and documentation

| Path | Contents | Reusable for Next.js? |
|---|---|---|
| `qa/visual-baseline/vite-2026-11-30/` | **Read-only official pre-migration reference.** `capture.mjs` (dependency-free Node 22 + Chrome DevTools Protocol), `baseline-data.json`, `BASELINE-REPORT.md`, 83 screenshots at 1440×900 / 768×1024 / 375×812 (screenshots are excluded from Git via `.git/info/exclude`). | Yes. Copy `capture.mjs` into a new folder; never write into this one. |
| `qa/visual-baseline/vite-2026-11-30-images/` | Post-image-integration capture: `capture.mjs`, `integration-checks.mjs` (43 checks per viewport: every product card, hover layer, modal Front/Detail, lookbook tile + modal, atelier finishes incl. alpha, search thumbnails, no remote or failed requests), `compare-to-baseline.mjs` (compares section heights, image counts, fallbacks, failed requests), `INTEGRATION-REPORT.md` (pass). | Yes, with the `#root` caveat in F-26. |
| `docs/audit/phase-01-audit.md` | Earlier architecture audit and long-range roadmap (DB, auth, PayHere). | Still accurate except where §9 below notes corrections. |
| `docs/plans/image-*.md` | Image generation / replacement plans. | Reference only. |

The QA scripts hard-code the Windows Chrome path (`C:/Program Files/Google/Chrome/Application/chrome.exe`) and default to `http://127.0.0.1:3000`, which is also the Next.js dev/start default port.

### 2.5 Feature inventory as implemented

Requirements in the brief, checked against the code:

| Required to preserve | Where it lives | Notes |
|---|---|---|
| Visual identity / design system | `src/index.css` `@theme`, Google Fonts links | Light theme only. |
| Local WebP images | `public/images/**`, `veronData.ts` | 24 files. |
| Hero slider and transitions | `HeroCampaign.tsx`, `.hero-*` CSS | CSS-driven; respects `prefers-reduced-motion` for transitions but not for auto-advance. |
| Navigation and "dropdown" interactions | `Navbar.tsx`, `Footer.tsx` | **There are no dropdown menus.** The navigation interactions are: smooth-scroll links, active-section highlighting, the mobile menu toggle (collapsible panel), and the footer currency `<select>`. |
| Collection sections | `CollectionsSection.tsx`, `TrendingAndSocial.tsx` (capsules) | |
| Product cards + hover | `FeaturedCatalog.tsx` | Hover = image scale 1.03 + alt-image crossfade + border. |
| Product detail modals | `ProductModal` | Opened from cards, search, lookbook. |
| Search | `SearchModal` | Client-side substring match. |
| Bag and wishlist | `BagDrawer`, `WishlistDrawer`, state in `App.tsx` | Includes mock checkout and order confirmation. |
| Brand Story | `BrandStorySection.tsx` | |
| Atelier interactive 3D | `Atelier3DSection.tsx` | **CSS 3D transforms, not WebGL.** No three.js / canvas. |
| Lookbook | `TrendingAndSocial.tsx` + `LookbookModal` | |
| Newsletter | `TrendingAndSocial.tsx` | Client-only success message. |
| Responsive layouts | Tailwind `sm` / `md` / `lg` | Verified at 375 / 768 / 1440 in the baseline. |
| Accessibility attributes / SEO content | Throughout; `index.html` | ARIA labels, `role="dialog"`, `aria-pressed`, `aria-selected`, `sr-only` label, `role="status"` toasts. |

---

## 3. Compatibility findings

Risk levels: **High** = could break the build or visibly break parity if ignored. **Medium** = likely visible difference or a tooling failure without a known fix. **Low** = cosmetic, hygiene, or an opportunity.

### 3.1 Vite-specific APIs, entry points and build assumptions

| ID | File | Current implementation | Compatibility issue | Recommended Next.js approach | Risk |
|---|---|---|---|---|---|
| F-01 | `index.html` | HTML shell with meta tags, font links, body classes, `#root`. | Next.js does not use `index.html`. | Move to `src/app/layout.tsx`: `metadata` export for title/description/OG/Twitter; font `<link>`s in `<head>`; `<html lang="en" className="scroll-smooth">`; same body classes; keep a `<div id="root">` wrapper (F-26). | Medium |
| F-02 | `src/main.tsx` | `createRoot(...).render(<App />)`. | Client bootstrap replaced by the App Router. | Delete in the implementation phase. `src/app/page.tsx` renders `<App />`. | Low |
| F-03 | `vite.config.ts` | Vite plugins, `copy-unbundled-src-assets`, `@` alias, AI Studio HMR flags. | Not used by Next.js. The copy plugin targets a folder that doesn't exist. | Replace with a minimal `next.config.ts` (no options needed for parity) and `postcss.config.mjs`. Drop the copy plugin and HMR flags. | Low |
| F-04 | `tsconfig.json` | `types: ["vite/client"]`. | Fails once `vite` is uninstalled. | Remove it. Let Next.js add `next-env.d.ts`, the `next` plugin entry and `.next/types` includes on first run, then review the generated diff. | Medium |
| F-05 | `tsconfig.json` | `allowImportingTsExtensions`; `main.tsx` imports `./App.tsx`. | Works with `noEmit`, but the only `.tsx`-suffixed import disappears with `main.tsx`. | Keep the option for now; remove in cleanup. Use extensionless imports in new files. | Low |
| F-06 | `tsconfig.json` | `paths: { "@/*": ["./*"] }` (repo root); unused in `src/`. | Harmless, but `@/` → root is unconventional for a `src/` layout. | Leave for parity; in cleanup, map `@/*` → `./src/*`. | Low |
| F-07 | `package.json` | `dev` binds `--host=0.0.0.0 --port=3000`. | QA scripts assume port 3000. | `next dev` / `next start` default to port 3000; keep `-p 3000` explicit. Use `-H 0.0.0.0` only if LAN testing is needed. | Low |
| F-08 | `package.json` | `lint` runs `tsc --noEmit`; CI calls `npm run lint`. | Name mismatch once ESLint is added. | The parity phases (M0–M4) keep `lint` = `tsc --noEmit` so CI is untouched; M5-g (separately approved) splits into `typecheck` + `lint` (ESLint) and updates CI together. | Low |
| F-09 | `package.json` | `clean` = `rm -rf dist server.js`. | Not Windows-portable; wrong targets for Next.js. | Replace with a Node one-liner removing `.next` (cleanup phase). | Low |

### 3.2 Browser-only APIs and hydration

Under Next.js, client components are **server-rendered once, then hydrated**. Code that touches `window` / `document` during render, or that renders different output on server and client, would break. None of the current code does.

| ID | File | Current implementation | Compatibility issue | Recommended Next.js approach | Risk |
|---|---|---|---|---|---|
| F-10 | `App.tsx` (scroll spy, Escape, toast timer) | `window` / `document` inside `useEffect`. | None. Effects don't run on the server. | Keep as is. | Low |
| F-11 | `Navbar`, `Hero`, `Collections`, `BrandStory`, `Trending`, `Footer` | `document.getElementById(...).scrollIntoView` inside click handlers. | None. Handlers only run in the browser. No router is involved; links are `<a href="#id">` with `preventDefault`. | Keep as is. Do not convert to `next/link` (it would add hash navigation and change behaviour). | Low |
| F-12 | `HeroCampaign.tsx:25-41` | `setCopyOut` and a `setTimeout` are called **inside** the `setCurrentSlide` updater. | React may run updaters twice in development StrictMode, which Next.js enables by default in the App Router (the Vite app has no StrictMode). Expect duplicated work in **dev only**; the ref-guarded timer makes it mostly benign. Production is unaffected. | Parity phases: keep the code; confirm behaviour in `next dev` and `next start`. Deferred optional fix (M6-c): compute `next` outside the updater (the same logic `goToSlide` already uses). | Medium |
| F-13 | `HeroCampaign.tsx`, `Atelier3DSection.tsx` | Pointer/mouse handlers with `getBoundingClientRect`. | None. | Keep. | Low |
| F-14 | `DrawersAndModals.tsx:83` | `Math.random()` order number, inside the submit handler. | None (not during render). | Keep. | Low |
| F-15 | `DrawersAndModals.tsx` (`SearchModal`) | `autoFocus` on the input; the modal only mounts after user action. | None. Never server-rendered while open. | Keep. | Low |
| F-16 | `ResilientImage.tsx` | `onError` swaps in a placeholder. | **Behaviour change under SSR.** The `<img>` is now in the server HTML, so if an image fails *before hydration*, React never sees the `error` event and the placeholder never appears (a known React SSR limitation). In the Vite app images only start loading after React mounts, so `onError` always fires. All images are local, so failures are unlikely, but the fallback is part of the approved design. | Add a mount-time check in `ResilientImage` (`ref` + `useEffect`: if `img.complete && img.naturalWidth === 0`, set the error state). Tiny change, no visual impact when images load. Verify with a deliberately broken path in a test page or via CDP request blocking. | Medium |
| F-17 | `HeroCampaign.tsx`, `index.css` | 3 stacked slide layers; inactive layers `opacity: 0` via CSS. | SSR renders slide 0 active, identical to the Vite first render. The CSS transition only runs on class change, so there is no flash. | Keep. | Low |
| F-18 | Material Symbols (`index.html`, used in every component) | Icons are ligature text (`shopping_bag`, `close`…) styled by Google's font CSS with `display=block`. | In the Vite app, nothing is painted until JS runs, so icon words were never visible. With SSR the HTML paints first; `display=block` hides the text for up to ~3 s while the font loads, but on a slow or failed font load the **raw ligature words can show**. | Keep the `<link>` and `display=block` for parity. Check the first paint on a throttled network during QA. Self-hosting the icon font is a later, optional step. | Medium |
| F-19 | `index.html` | `<html class="scroll-smooth">`. | Recent Next.js versions warn about `scroll-behavior: smooth` on `<html>` and ask for `data-scroll-behavior="smooth"` so route transitions aren't smooth-scrolled. This app has one route, so there is no behaviour change either way. | Keep `scroll-smooth`; add `data-scroll-behavior="smooth"` if the chosen Next.js version asks for it. | Low |

### 3.3 TypeScript, linting and third-party packages

| ID | File | Current implementation | Compatibility issue | Recommended Next.js approach | Risk |
|---|---|---|---|---|---|
| F-20 | `package.json` | `typescript@7.0.2` (the native-compiler release). The installed package has `lib/tsc.js` but **no `lib/typescript.js`**, so it exposes no JavaScript Compiler API. | Next.js type-checks during `next build` and needs either the Compiler API or its experimental CLI checker. The TypeScript ESLint tooling needs the Compiler API: `typescript-eslint@8.74.0` declares `typescript: ">=4.8.4 <6.1.0"`. TS 7 is outside that range. | **Revision 2 (decided):** pin `typescript` to **6.0.3** (exact). Keep build-time type checking **on**; do **not** set `typescript.ignoreBuildErrors`; no dual compiler installs or TS 7 workarounds. `npm run lint` stays `tsc --noEmit`. Evidence in §10.1. | **High** → resolved by decision |
| F-21 | `package.json` | `react` / `react-dom` 19.3.1. | Next.js App Router ships its own React build internally and requires a compatible `react` peer. 19.x satisfies current Next.js. | Keep. Let `npm` resolve peers; do not add `--force`/`--legacy-peer-deps`. | Low |
| F-22 | `package.json` | `@tailwindcss/vite` 4.3.5. | Vite-only plugin. | Replace with `@tailwindcss/postcss` (same 4.3.x minor) + `postcss`. `@import "tailwindcss"` and `@theme` stay identical. | Low |
| F-23 | `package.json` | Unused dependencies: `@google/genai`, `express`, `@types/express`, `dotenv`, `motion`, `lucide-react`, `tsx`, `esbuild` (direct devDep), `autoprefixer` (Tailwind v4 doesn't need it). Verified: none is imported in `src/`. | Not incompatible, but they add install time and surface area. `express` has no role in a Next.js app on Vercel. | Remove in a separate cleanup commit after parity (not mixed into the toolchain swap). Re-add `motion` only when a new animation needs it. | Low |

**Dependency decisions**

| Package | Decision | Reason |
|---|---|---|
| `react`, `react-dom`, `@types/react`, `@types/react-dom`, `@types/node` | Retain | Required. |
| `tailwindcss` | Retain | Same major/minor. |
| `typescript` | **Pin to `6.0.3`** (revision 2) | Replaces 7.0.2; provides both the Compiler API and the `tsc` CLI. See F-20. |
| `vite`, `@vitejs/plugin-react`, `@tailwindcss/vite` | Replace | → `next`, `@tailwindcss/postcss`, `postcss`. |
| `@google/genai`, `express`, `@types/express`, `dotenv`, `tsx`, `esbuild`, `autoprefixer` | Remove | Unused; AI Studio leftovers. |
| `motion`, `lucide-react` | Remove (or defer) | Unused today. `motion` is the planned tool for *future* animation; re-add it then. |
| `eslint`, `eslint-config-next` | Add (later phase) | Real linting; see F-20. |

### 3.4 CSS, fonts and assets

| ID | File | Current implementation | Compatibility issue | Recommended Next.js approach | Risk |
|---|---|---|---|---|---|
| F-24 | Vercel project (dashboard) | Preset reported as **Vite** with output `dist` (per Phase 01). **Not inspected:** the dashboard is not readable from the repository. | A Next.js build under a Vite preset publishes the wrong output, and preview deployments share project settings. | **Revision 2 (decided):** commit a `vercel.json` with `"framework": "nextjs"` on `feature/nextjs-migration` only. Deployments that contain the file use the Next.js preset; dashboard settings are not changed during M0–M3; production stays on Vite until the branch is merged into the production branch. Merging carries `vercel.json` with it, which is what switches production. Whether any dashboard Build Command / Output Directory **overrides** are enabled is unknown; check the first preview's build log (plan §M4). | **High** → resolved by decision, pending preview verification |
| F-25 | `src/index.css` | Tailwind v4 via the Vite plugin; `@theme` tokens; plain CSS outside layers. | Same Tailwind engine under PostCSS. Two things to confirm: **(a)** automatic source detection scans from the project root in both setups, but the exact scan set may differ (e.g. `design/*.html`, `qa/*.mjs`). Extra utilities only add rules, they can't restyle elements that don't use them. **(b)** The known easing-token bug (`--transition-timing-function-*` instead of `--ease-*`, so `ease-image-reveal` / `ease-state-change` emit no CSS; Phase 01 §3.3) must be carried over **unchanged** so animations feel the same. | Copy the file verbatim to `src/app/globals.css`. Compare the built CSS rule set (and size) against the Vite build. Fix the easing tokens later as a separate, approved change. | Medium |
| F-26 | `qa/visual-baseline/**/capture.mjs`, `integration-checks.mjs` | Selectors such as `#root img`, `#root > div > footer`, `#root div[role=img]`. | Next.js has no `#root`; the scripts would silently measure nothing. | In `layout.tsx` wrap `{children}` in an unstyled `<div id="root">`. This mirrors the Vite DOM exactly: `body > div#root > div.min-h-screen`, so `App`'s top-level `<div>` stays its direct child and `#root > div > footer` still matches. The scripts then run unmodified (copied into a new folder). **Revision 2:** the wrapper is **conditional**. Keep it only if M2/M3 confirm (a) its computed style is a plain block with no margin, padding or border, (b) page and section heights equal the baseline at all three viewports, and (c) every `#root …` selector in the copied scripts matches the same element count as on Vite. If any check fails, remove the wrapper and adapt selectors **in the new QA folder only**. | **High** (blocks parity verification) |
| F-27 | `index.html` font `<link>`s | Google Fonts CSS (unlayered) loaded before the app CSS. Google's `.material-symbols-outlined` rules and the app's own `.material-symbols-outlined` block are both unlayered; Tailwind utilities are layered. | Stylesheet order may differ in Next.js (font `<link>`s in `<head>` vs CSS chunks). Overlapping properties (`display`, `line-height !important`, `white-space`, `direction`) have the same values in both, so order should not matter, but icon box sizes must be confirmed. | Keep the `<link>`s in `layout.tsx` `<head>`, in the same order. Compare icon bounding boxes in `baseline-data.json`. Move to `next/font` only as a later, separately verified step (Playfair's `opsz` axis and the font-family names must map onto the `--font-*` tokens). | Medium |
| F-28 | `public/images/**`, `ResilientImage.tsx` | Root-relative `/images/...` URLs served from `public/`; plain `<img>`, no `width`/`height`, no `loading`, `referrerPolicy="no-referrer"`. | `public/` works identically in Next.js. `next/image` would change markup (attributes, `srcset`, lazy loading, wrappers with `fill`) and is **not** needed for parity. ESLint's `@next/next/no-img-element` will warn. | Keep `public/images/` byte-identical and keep `<img>`. Disable `no-img-element` for `ResilientImage.tsx` with a comment. Consider `next/image` (or just `loading="lazy"` + `fetchPriority="high"` on hero slide 1) later, with screenshot verification. | Low |
| F-29 | `veronData.ts` | Tailwind class names stored as strings in data (swatches, finishes). | Fine as long as the file stays inside Tailwind's source scan (it does; `src/` is scanned). | Keep. If data later moves to a database, add a safelist / `@source inline(...)`. | Low |

### 3.5 Routing, SEO and deployment

| ID | File | Current implementation | Compatibility issue | Recommended Next.js approach | Risk |
|---|---|---|---|---|---|
| F-30 | Whole app | Single page; in-page sections addressed by id (`hero`, `collections`, `featured`, `story`, `immersive-3d`, `trending`); overlays driven by state, not URLs. | No routing to migrate. Unknown paths: Vite dev falls back to `index.html`; Next.js returns a 404. | One route: `src/app/page.tsx`. Add `not-found.tsx` styled with existing tokens in the SEO phase. Do not introduce product/collection URLs in this migration. | Low |
| F-31 | `index.html` | Static meta tags; content rendered only after JS. | **Opportunity.** Under Next.js the full storefront HTML (h1, h2s, product names, alt text) is server-rendered, which is a large crawlability gain at no design cost. | Port the existing tags 1:1 through the `metadata` export. Later (approved separately): `metadataBase` (needs the production domain), `og:image` / `twitter:image` from an approved hero WebP, a favicon/icon from the existing wordmark SVG, `robots.ts`, `sitemap.ts`, `Organization` JSON-LD. | Low |
| F-32 | `.github/workflows/ci.yml` | `npm ci` → `npm run lint` → `npm run build`. Triggers: push to `main` / `staging`, PRs **into** `main` / `staging`, manual dispatch. | Works unchanged if script names are kept. No `.next/cache` caching. Pushes to `feature/nextjs-migration` alone do **not** run CI; it runs once a PR into `staging` / `main` is opened (or via manual dispatch). | Parity phases: no CI change needed. Later: add `.next/cache` caching and an ESLint step. | Low |
| F-33 | `README.md`, `metadata.json`, `.env.example` | AI Studio boilerplate. | Misleading after migration. | Rewrite README; drop `metadata.json` and the Gemini entries (cleanup phase, with approval since it deletes files). | Low |

---

## 4. Server vs Client Component classification

| Module | Today | Why | Parity migration | Later candidate? |
|---|---|---|---|---|
| `app/layout.tsx` (new) | — | Static shell | **Server** | — |
| `app/page.tsx` (new) | — | Renders `<App />` | **Server** | — |
| `App.tsx` | Client | 17 state hooks, effects, `window` | **Client boundary** (`'use client'`) | Splits into a client `StorefrontProvider` + sections once routes exist |
| `Navbar.tsx` | Client | State, handlers | Client | Stays client |
| `HeroCampaign.tsx` | Client | Timers, state, pointer | Client | Stays client |
| `CollectionsSection.tsx` | Client | Handler + `document`; no hooks | Client | Static markup could be Server with a small client link; low value |
| `FeaturedCatalog.tsx` | Client | Filter + swatch state | Client | Grid could be server-rendered from a DB later; cards stay client |
| `BrandStorySection.tsx` | Client | Only one scroll handler | Client | **Best Server candidate** (extract a `ScrollLink` client leaf) |
| `Atelier3DSection.tsx` | Client | Pointer state | Client | Stays client |
| `TrendingAndSocial.tsx` | Client | Newsletter state, handlers | Client | Could split: capsule/lookbook grid vs newsletter form |
| `Footer.tsx` | Client | Currency `<select>`, handlers | Client | Static columns could be Server |
| `DrawersAndModals.tsx` | Client | All interactive | Client | Stays client |
| `ResilientImage.tsx` | Client | Error state | Client | Stays client |
| `veronData.ts` | Shared module | Pure data + `formatPrice` | Shared (no directive) | Becomes a server data source when the DB lands |

**Important:** marking `App.tsx` `'use client'` does **not** turn off server rendering. Next.js still renders the whole tree to HTML on the server; the directive only means it also ships as JavaScript and hydrates. SEO benefits from F-31 apply even with this boundary.

**Why not push the boundary down now?** All section state is coupled through `App.tsx` (e.g. a collection click sets the catalog filter; a lookbook item opens the product modal). Making sections Server Components first requires a client Context provider for that state, which is a refactor, not a port. Most of the shipped JS is the interactive code and `veronData.ts`, which search, bag and modals need on the client anyway, so the saving would be small. Revisit when real routes and a database arrive.

---

## 5. Risk assessment

| # | Risk | Likelihood | Impact | Mitigation | Owner phase |
|---|---|---|---|---|---|
| R1 | TS 7 incompatible with Next.js build type-check or TypeScript ESLint tooling (F-20) | Resolved by decision | High (build fails) | Pin TypeScript 6.0.3; build-time type checking stays on; no `ignoreBuildErrors` | M1 |
| R2 | Vercel preview builds with the Vite preset (F-24) | Low once `vercel.json` lands | High | Branch-scoped `vercel.json` (`"framework": "nextjs"`) in the M1+M2 unit, so the branch can never be pushed as a Next.js app without it; verify the first preview's build log | M1+M2 / M4 |
| R3 | QA scripts measure nothing because `#root` is gone (F-26) | Certain if unaddressed | High | `<div id="root">` wrapper | M2 |
| R4 | CSS / font order changes icon or text metrics (F-25, F-27) | Low–Medium | Medium | Verbatim CSS, same `<link>` order, compare `baseline-data.json` text and icon boxes | M2–M3 |
| R5 | Image fallback silently stops working under SSR (F-16) | Low | Medium | Mount-time `complete && naturalWidth === 0` check | M2 |
| R6 | Raw icon ligature words flash on slow networks (F-18) | Low | Low–Medium | Keep `display=block`; throttled first-paint check | M3 |
| R7 | StrictMode double-invoke in dev changes hero timing (F-12) | Medium (dev only) | Low | Verify in `next start`; optional updater fix later | M3 / M6 |
| R8 | Built CSS includes extra utilities from a different scan set (F-25) | Medium | Low | Diff built CSS; optional `@source not` | M3 |
| R9 | Scope creep: "improvements" slipped into the port | Medium | High | Parity-only rule for M1–M4; every optional change is its own approved commit | All |
| R10 | Screenshot timing differs because SSR HTML lets images load before JS | Medium | Low | Capture with the same paused-slide convention; compare `00-initial-viewport` by eye only | M3 |

---

## 6. Accessibility and SEO baseline to preserve

Existing attributes that must survive the port unchanged (verify by comparing the accessibility tree; see plan §5):

- `aria-label`s on every icon button (search, account, wishlist count, bag count, close buttons, slide prev/next, pause/resume).
- `aria-expanded` on the mobile menu toggle; `aria-label="Primary navigation"` / `"Mobile navigation"`.
- `role="tablist"` / `role="tab"` / `aria-selected` on hero slides and catalog filters.
- `aria-pressed` on wishlist toggles, swatches and atelier finishes; `role="group"` labels.
- `role="dialog" aria-modal="true" aria-label` on all 7 overlays.
- `role="status"` on the toast and newsletter confirmation; `sr-only` label on the newsletter email; labelled currency `<select>`.
- Descriptive `alt` text for all 24 images (updated in `84d8283`).
- One `<h1>` (hero title, changes with the slide; SSR renders slide 1's title), `h2` per section.

Known pre-existing accessibility gaps (Phase 01 §4.8): no focus trap or focus restore in overlays, no body scroll lock, `tablist` without `tabpanel` or arrow keys, hero auto-advance ignores `prefers-reduced-motion`, 14 px swatch targets. **These are out of scope for the parity migration** and listed as optional follow-ups so they don't change the approved UI unannounced.

---

## 7. Build and deployment assumptions to replace

| Assumption today | Under Next.js |
|---|---|
| `vite build` → static `dist/` | `next build` → `.next/`; the page is statically prerendered (no dynamic APIs), served by Vercel's Next.js runtime |
| `vite preview` | `next start` |
| Dev server on `0.0.0.0:3000` | `next dev -p 3000` |
| Vercel preset Vite, output `dist` | Preset Next.js (dashboard or `vercel.json`) |
| `tsc --noEmit` as "lint" | `tsc --noEmit` stays (typecheck); ESLint added as real lint |
| No env vars | Still none for this migration. `.env.example` cleaned of Gemini entries later |

---

## 8. Corrections and updates to `phase-01-audit.md`

| Phase 01 statement | Status at `84d8283` |
|---|---|
| §4 High #4: hot-linked AI Studio image URLs | **Resolved.** All 24 images are local WebP files in `public/images/`. |
| §3.4 #4: adopt `next/image` "with `remotePatterns`, or after images are re-hosted" | Images are already local, so `remotePatterns` is not needed. `next/image` stays optional. |
| §3.4 #6: "Playwright screenshot baselines" | Baselines exist, but were made with a **dependency-free CDP script**, not Playwright. Reuse that tooling; adding Playwright is an optional, separately approved install. |
| §6 project structure (`(storefront)`, `server/`, `admin/`, auth routes) | Long-range target. **Out of scope** for this migration, which creates only `layout.tsx`, `page.tsx` and `globals.css`. |
| Brief: "Navigation and dropdown interactions" | The code has **no dropdown menus**. Navigation interactions are scroll links, active-section highlighting, the mobile menu panel and the footer currency select. |
| Brief: "Atelier interactive 3D section" | Implemented with **CSS 3D transforms**, not WebGL. No 3D library compatibility concerns. |

---

## 9. Files inspected

`package.json`, `package-lock.json` (resolved versions), `vite.config.ts`, `tsconfig.json`, `index.html`, `metadata.json`, `.env.example`, `.gitignore`, `.git/info/exclude`, `README.md`, `.github/workflows/ci.yml`, `src/main.tsx`, `src/App.tsx`, `src/index.css`, `src/data/veronData.ts`, `src/components/{Atelier3DSection, BrandStorySection, CollectionsSection, DrawersAndModals, FeaturedCatalog, Footer, HeroCampaign, Navbar, ResilientImage, TrendingAndSocial}.tsx`, `public/images/**` (listing) and `public/images/CREDITS.md`, `qa/visual-baseline/vite-2026-11-30/{BASELINE-REPORT.md, capture.mjs}`, `qa/visual-baseline/vite-2026-11-30-images/{INTEGRATION-REPORT.md, capture.mjs, integration-checks.mjs, compare-to-baseline.mjs}`, `docs/audit/phase-01-audit.md`, `docs/plans/` (listing). Not present: `vercel.json`, `.vercel/`, `.env`, ESLint/Prettier configs, test frameworks.

---

## 10. Revision 2: review corrections and verified evidence (2026-11-30)

### 10.1 TypeScript compatibility evidence

The npm registry queries below were read-only. The Next.js and TypeScript tarballs were downloaded with `npm pack` into a temporary scratch folder outside the repo and inspected there; nothing was installed into the project.

| Fact | Evidence |
|---|---|
| Selected Next.js: **16.4.6** | `npm view next dist-tags` → `latest: 16.4.6`, published 2026-11-09. Peer `react` / `react-dom`: `^18.2.0 \|\| ^19.0.0` (19.3.1 installed satisfies it). Engines: `node >=20.9.0` (local 22.22.0 and CI 22 satisfy it). |
| Selected TypeScript: **6.0.3** | Latest 6.x on npm (published 2026-04-16). Tarball contains `lib/typescript.js` (Compiler API), `lib/tsc.js` and `bin/tsc`. Engines `node >=14.17`. |
| Installed TypeScript 7.0.2 has no Compiler API | `node_modules/typescript/lib/` contains `tsc.js` but **no `typescript.js`**. |
| Next.js 16.4.6 rejects a TypeScript package without the Compiler API in API mode | `dist/lib/verify-typescript-setup.js:129-130`: if not in CLI mode and `apiPath` is missing, it throws `getTypeScriptApiMissingError`: *"TypeScript {version} does not provide the compiler API required by Next.js. Set `experimental.useTypeScriptCli` back to true … or install TypeScript 6 instead."* |
| Next.js 16.4.6 also ships an experimental CLI type-check path | `dist/server/config-shared.js:263` sets `experimental.useTypeScriptCli: true` in the default config, and `dist/lib/typescript/runTypeScriptCli.js` has TS 7-specific handling. **This means TS 7 might build under the defaults of this exact release, but only via an `experimental` code path.** Per the review decision it is **not** relied on: TS 6.0.3 satisfies both the API and CLI modes, so the build works whichever mode is active. |
| `ignoreBuildErrors` does not skip TypeScript package detection | `dist/build/type-check.js:119-131`: with `ignoreBuildErrors`, Next.js still calls `verifyAndRunTypeScript` (it logs "Finished TypeScript config validation"); only the error reporting is skipped. This confirms the review's point: it is not a fix for package detection, and it is **not used**. |
| TypeScript ESLint tooling requires TypeScript < 6.1 | `npm view typescript-eslint@latest` → 8.74.0, peer `typescript: ">=4.8.4 <6.1.0"`. 6.0.3 is in range; 7.0.2 is not. (`eslint-config-next@16.4.6` itself declares `typescript >=3.3.1`.) ESLint is still deferred to M5. |
| Tailwind PostCSS plugin matches the current Tailwind | `@tailwindcss/postcss@4.3.5` exists, matching `tailwindcss@4.3.5`; `postcss` latest is 8.5.34. |

**Still to verify during M1+M2 (cannot be proven without installing):** `npm install` resolves cleanly with no peer warnings needing `--force`; `next build` prints "Running TypeScript" (type checking active) and finishes with type checking passing; `npm run lint` (`tsc --noEmit`) passes under 6.0.3. TS 6 is a minor-version step down from 7 for this codebase; no TS 7-only syntax or options are used in `tsconfig.json` or `src/`.

### 10.2 Branch facts

- `feature/nextjs-migration`, `staging`, `origin/staging` and `origin/feature/nextjs-migration` all point to `439a4c4` ("Merge pull request #2 from KasunInd27/feature/nextjs-architecture").
- `git diff 84d8283 439a4c4` is empty, so the audited tree and the migration branch tree are identical.

### 10.3 What changed in this document

- Header: migration branch and revision note.
- §1: blocker list updated with the decisions.
- F-20, dependency table, R1: TypeScript 6.0.3 pin; `ignoreBuildErrors` removed as an option.
- F-24, R2: branch-scoped `vercel.json`; dashboard settings explicitly not inspected.
- F-26: `#root` wrapper made conditional, with explicit keep/remove criteria.
- F-08: "Phase A" wording replaced with M0–M4 / M5-g.
- F-32: CI trigger behaviour for the feature branch.
- §10: this section.
