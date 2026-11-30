# VÉRON — M5 Frontend Cleanup: QA Report

| | |
|---|---|
| Date | 2026-11-30 (M5-a–h); 2026-12-01 (M5-f `not-found.tsx` and final re-run of every suite) |
| Branch / HEAD | `feature/nextjs-migration` @ `5fc89f7` + uncommitted M5 working tree |
| App under test | `next start -p 3000` (Next.js 16.4.6 production build of the M5 tree) |
| References | `../next-2026-11-30/` (M3) and `../vite-final-2026-11-30/` (M0). Both read-only; checksums verified unchanged after the run (661 files) |
| Browser | Headless Chrome, DPR 1, sRGB, scrollbars hidden, HTTP cache disabled (same as M3) |
| Viewports | Desktop 1440×900 · Tablet 768×1024 (touch) · Mobile 375×812 (touch) |

**Result: PASS.** M5 introduces no structural, visual or functional change to the storefront homepage. There are two intended additions:

- The site now has a favicon, so the `/favicon.ico` 404 recorded in M0 and M3 no longer occurs.
- Unknown URLs render the approved VÉRON 404 page (section 5).

## 1. Scripts in this folder

| Script | Origin | Change |
|---|---|---|
| `capture.mjs`, `integration-checks.mjs`, `functional-checks.mjs`, `pixel-diff.mjs` | Copies of M3 | None |
| `compare.mjs` | Copy of M3 `compare-to-m0.mjs` | Reference folder is an argument (default `next-2026-11-30`); writes `comparison-to-<ref>.json` |
| `fallback-check.mjs` | New | Blocks two approved images with CDP `Network.setBlockedURLs` and checks the `ResilientImage` placeholder |
| `not-found-check.mjs` | New | Loads a nonexistent URL at all 3 viewports and checks the 404 status, copy, tokens, layout and console. Captures `not-found/*.png`, then clicks both home links |

## 2. Results

| Check | Result |
|---|---|
| Structural comparison vs M3 (`comparison-to-next-2026-11-30.json`) | `totalExactDiffs: 0` at all 3 viewports |
| Structural comparison vs M0 (`comparison-to-vite-final-2026-11-30.json`) | `totalExactDiffs: 0` at all 3 viewports |
| Page heights | 7200 / 8955 / 10231 px (unchanged) |
| Images | 20/20 loaded per viewport, 0 fallbacks, 0 remote requests; 25/25 files under `public/images` byte-identical when served |
| Integration checks (`integration-data.json`) | 129/129 (43 per viewport); atelier alpha equal to M0 |
| Functional checks (`functional-prod.json`) | 33/33, including hero timing (5447 ms interval), bag, checkout and order history, wishlist, modals, search, lookbook, currency, atelier, newsletter, mobile menus, and no console errors or hydration warnings |
| Fallback (`fallback-check.json`) | 6/6: blocked images are replaced by the branded placeholder with the original alt text as `aria-label`; layout box preserved; no JS errors |
| Network failures | M3: `404 /favicon.ico` (desktop). M5: **none** |
| Favicon | SSR HTML contains `<link rel="icon" href="/icon.svg?…" sizes="any" type="image/svg+xml">`; `/icon.svg` returns 200 `image/svg+xml` |

## 3. Pixel differences

**Section screenshots vs M3 (`pixel-diff-vs-m3.json`, final run):** 71/83 are pixel-identical. The other 12 are the timing-dependent files documented in the M3 report: hero slide zoom and transitions, the backdrop blur over the moving hero, and hover colour sampling on "SHOP". Their figures stay within M3's own run-to-run variance. For example, desktop `hero-slide-03` came out at 37.39 % on the first M5 run and 32.18 % on the final run, compared with 37.40 % in M3-vs-M0. One hero section crop (`tablet/section-02-hero`) differs by 0.007 %, from autoplay timing.

**Integration screenshots vs M3 (`pixel-diff-integration-vs-m3.json`, final run):** 92/99 are identical. Remaining differences:

- the hover crossfade/scale mid-transition on one card (`card-hover-ribbed-merino-silk-knit`)
- the lookbook tile hover on two tiles
- max Δ 1–2 rasterisation noise

**Variance control.** The integration capture was run twice on the same M5 build. Run 1 and run 2 differ from each other in the same files and by the same percentages, for example mobile product modals at 0.25–0.34 %, so these are capture-timing effects, not M5 changes. Each was also reviewed by eye.

## 4. Screenshots

`screenshots/`, `integration/`, `fallback/` and `not-found/` are kept out of Git in the same way as earlier phases. Add them to `.git/info/exclude` if wanted; this was not done automatically.

## 5. M5-f custom 404 page (`src/app/not-found.tsx`, approved design)

Tested against the production build with `/this-page-does-not-exist`, plus spot checks of `/products/unknown-item` and `/x?y=1`. Results are in `not-found-check.json` (**51/51**, 17 checks × 3 viewports); screenshots are in `not-found/{desktop,tablet,mobile}-404.png`.

| Check | Result |
|---|---|
| HTTP status | 404 for every nonexistent URL tested; `/` still returns 200 |
| Head | `<title>Page Not Found — VÉRON</title>`, `<meta name="robots" content="noindex">` (added by Next.js), favicon link present |
| Server-rendered HTML | Approved copy, `<h1>`, both `href="/"` links and the `#root` wrapper are in the raw response |
| Copy | "Error 404" / "This piece is not in the collection." / "The page you're looking for may have moved or no longer exists. Return to the flagship to continue browsing the collection." / "Return to the Flagship", exact |
| Tokens (computed) | Surface `#F7F5F0`; Playfair heading `#252525`; Red Hat Mono uppercase eyebrow in primary `#7F3015`; Poppins copy; CTA with primary background and uppercase, the same classes as the hero primary CTA |
| Structure | Brand mark + "VÉRON" wordmark (same paths as the Navbar) linking to `/`; no header, nav or footer; 0 running animations |
| Responsive | No horizontal overflow and no vertical scroll at 1440×900, 768×1024 and 375×812; every content box is inside the viewport |
| Navigation | Both "Return to the Flagship" and the wordmark navigate client-side to `/`, and the storefront renders (`#hero`, `#featured` present) at all 3 viewports |
| Console | No errors, exceptions or hydration warnings on the 404 page or after navigating home (the document's own expected 404 response is excluded) |
| Homepage regression | After adding the page, the full suite was re-run: `totalExactDiffs: 0` vs M3 and M0, integration 129/129, functional 33/33, fallback 6/6, no network failures, no console messages |

Screenshots were reviewed by eye. They match the approved layout: a centred lockup at the top, then the eyebrow, heading, copy and CTA centred in the remaining space. The heading uses `display-lg-mobile` below the `lg` breakpoint, the same as the storefront's section headings.
