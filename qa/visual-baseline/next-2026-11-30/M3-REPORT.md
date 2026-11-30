# VÉRON — M3 Visual Parity Report (Next.js vs M0 Vite baseline)

| | |
|---|---|
| Date | 2026-11-30 |
| Branch / HEAD | `feature/nextjs-migration` @ `439a4c4` + uncommitted M1+M2 working tree |
| App under test | `next start -p 3000` (Next.js 16.4.6 production build, the validated in-repo build) |
| Reference | `../vite-final-2026-11-30/` (M0). Read-only, verified unchanged |
| Browser | Headless Chrome 158.0.8127.88, DPR 1, sRGB, scrollbars hidden, HTTP cache disabled (same as M0) |
| Viewports | Desktop 1440×900 · Tablet 768×1024 (touch) · Mobile 375×812 (touch) |
| App changes during M3 | **None.** No parity defects were found, so no fixes were made. |

**Result: PASS.** There are no structural differences from M0. Every remaining pixel difference falls in one of the known variance categories from the M0 report, and all functional checks pass on Next.js.

## 1. Scripts in this folder

| Script | Origin | Change |
|---|---|---|
| `capture.mjs` | Copy of M0 | One line (358): the freshness check reads the server-rendered HTML of `/` instead of the Vite-served `/src/data/veronData.ts`, which Next.js doesn't serve. Everything else is unchanged (line endings became LF). |
| `integration-checks.mjs`, `pixel-diff.mjs` | Copies of M0 | Unchanged |
| `compare-to-m0.mjs` | New | Exact deep comparison of every deterministic field against M0 |
| `functional-checks.mjs` | New | 33 interaction checks (hero, catalogue, bag, checkout, wishlist, modals, search, lookbook, currency, atelier, newsletter, menus, console) |

## 2. Structural comparison (exact; `comparison-to-m0.json`)

Fields compared for exact equality at each viewport: `url`, `title`, `viewport`, `dpr`, `media`, `pageHeight`, `horizontalOverflow`, `overflowingElements`, `navVisible`, `serviceWorker`, `fonts`, `sections`, `grids`, `images` (src, loaded, natural size, box, object-fit/position), `fallbacks`, `typography` (per-text-node font family, size, weight, line-height, tracking, box), `colors`.

| Viewport | Page height (M0 → Next) | Images loaded | Fallbacks | Overflow | Differing fields |
|---|---|---|---|---|---|
| Desktop | 7200 → **7200** | **20/20** | **0** | **0** | **none** |
| Tablet | 8955 → **8955** | **20/20** | **0** | **0** | **none** |
| Mobile | 10231 → **10231** | **20/20** | **0** | **0** | **none** |

`totalExactDiffs: 0`. Section heights, grids, typography, text positions, colours and image boxes are identical to M0.

Freshness: the served HTML contains the local hero, collection and trench paths, and **25/25** files under `public/images` are byte-identical when served.

## 3. Integration checks (`integration-data.json`)

| | Desktop | Tablet | Mobile |
|---|---|---|---|
| Checks | **43/43** | **43/43** | **43/43** |

Summary: `{"total":129,"passed":129,"failed":[]}`, identical to M0. Atelier WebP alpha is identical to M0 (corners 0, centre-hole alpha 22).

## 4. Screenshot comparison (`pixel-diff-vs-m0.json`)

| Set | Files | Pixel-identical to M0 | Different |
|---|---|---|---|
| `screenshots/` | 83 | **72** | 11 |
| `integration/` | 99 | **92** | 7 |

For context, two runs of the *same* Vite app (M0 vs the image-integration run) matched only 45/83 and 74/99.

**Every differing file, classified:**

| Category | Files | Evidence |
|---|---|---|
| Hero zoom / transition timing | `hero-slide-02`, `hero-slide-03`, `hero-transition-03-to-01-320ms` at all 3 viewports (9 files) | Differences are inside the image area (bounding box starts at y = 235 on desktop, below the copy). Desktop `hero-slide-02` is 21.26 % / max Δ 21, almost identical to Vite-vs-Vite (original vs M0: 21.29 % / max Δ 21, same box). Tablet/mobile max Δ ≤ 24. |
| Blur over moving hero | `tablet/nav-mobile-menu-open` | 9.27 %, max Δ 11, confined below the menu panel (the backdrop blur over the hero). Vite-vs-Vite showed the same file at 7.96 % / max Δ 8. |
| Hover colour sampling (text only) | `desktop/nav-hover-shop` | 181 px, box 108,35–140,42 (the "SHOP" glyphs only). Vite-vs-Vite in the same box: 184 px / max Δ 80 (original vs M0). Next vs M0 is smaller (max Δ 41). Reviewed by eye: identical, SHOP shown in the hover colour. |
| Rasterisation noise | 7 integration shots (lookbook tile, modal Front/Detail views) | max Δ **1** of 255, ≤ 68 px each |

No difference falls outside these categories. No layout, typography or colour regression was found.

## 5. Functional interaction checks (`functional-*.json`)

The identical script was run against three targets. The Vite reference is HEAD `439a4c4` exported read-only with `git archive` into a scratch folder, installed separately and served on port 3010. The repo was not touched.

| Target | Result | Hero interval |
|---|---|---|
| Next.js production (`next start`) | **33/33** | 5,563 ms |
| Next.js dev (`next dev`, React StrictMode) | **33/33** | 5,461 ms; **no double advance** (risk R7 cleared) |
| Vite reference (original app) | **33/33** | 5,575 ms |

Covered: hero autoplay (one slide per step, ≈ 5.5 s), hover pause, pause/resume, tabs and prev/next wrap; curated 4 ↔ all 6; category tabs; nav, collection and capsule links filtering and scrolling; card swatch, wishlist toggle, Quick Add and toast → View Bag; bag +/−/Remove; checkout → confirmation → order shown in Account; wishlist Move to Bag; product modal Front/Detail, Add to Bag (closes the modal, which is the existing behaviour) and close; search (autofocus, 6 / 1 / empty state, result opens modal); lookbook → Shop This Piece; footer support notice; currency $680 → €626 → ₩938,400 → $680; atelier finishes (aria-pressed, mesh only on Mesh Study) and pointer tilt; newsletter confirmation; Escape; tablet and mobile menus with no overflow; console free of errors and hydration warnings.

**Pre-existing behaviour recorded (not a regression):** on tablet, choosing a link from the open mobile menu settles the page about the menu's height past `#featured`: **−278 px on both Vite and Next.js**. Cause: `Navbar.handleNavClick` calls `scrollIntoView` while the expanded menu still pushes content down, and the menu collapses afterwards. The behaviour is identical in both apps and out of scope for parity.

## 6. Console and network

| | Desktop | Tablet | Mobile |
|---|---|---|---|
| Console (capture run) | `/favicon.ico` 404 only (known, deferred to M5) | clean | clean |
| Failed requests | `/favicon.ico` 404 (same as M0) | none | none |
| Image requests (M0 → Next) | 42 → 42 | 42 → 42 | 42 → 42 |
| Remote image requests | 0 | 0 | 0 |
| Hydration errors / warnings | none (prod and dev) | none | none |

The Vite dev-client messages in M0 (`[vite] connecting…`, the React DevTools notice) are naturally absent.

## 7. Parity defects and fixes

**None found; no application changes were made in M3.**

## 8. Environment notes and side effects

- `next dev` blocks its dev resources for origins other than its own (`127.0.0.1` vs `localhost`); the dev run therefore used `http://localhost:3002`. This affects testing only.
- `next dev` generated **`AGENTS.md`** (679 bytes) at the repo root; per its own header, `next dev` re-adds it on every run. **Left in place for the user to decide** whether to commit it, exclude it, or disable it via `agentRules: false` (a config change, M5 scope).
- `next dev` rewrote `next-env.d.ts` to reference `.next/dev/types`; it was restored byte-identically to the approved build variant (`next build` writes the same).
- `screenshots/` and `integration/` here are excluded through `.git/info/exclude`, as for M0.
