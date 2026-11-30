# VÉRON — Visual Baseline (Vite, pre-Next.js migration)

| | |
|---|---|
| Captured | 2026-11-30 07:30 UTC |
| Source | Working tree on `feature/nextjs-architecture` @ `549f95a`, with uncommitted changes to `src/components/CollectionsSection.tsx` and `src/data/veronData.ts` and untracked `public/images/` |
| Server | Vite dev server already running at `http://127.0.0.1:3000` (PID 30348, `vite --port=3000 --host=0.0.0.0`, started from this repo) |
| Browser | Headless Chrome 158.0.8127.88, device scale factor 1, sRGB, scrollbars hidden, HTTP cache disabled |
| Viewports | Desktop 1440×900 · Tablet 768×1024 (mobile + touch emulation) · Mobile 375×812 (mobile + touch emulation) |
| Artifacts | `screenshots/{desktop,tablet,mobile}/*.png` (83 files) · `baseline-data.json` (raw measurements) · `capture.mjs` (reproduction script) |

Reproduce: start the dev server, then run `node qa/visual-baseline/vite-2026-11-30/capture.mjs http://127.0.0.1:3000`. The script needs no dependencies (Node 22 built-in WebSocket and Chrome DevTools Protocol).

---

## 1. Freshness verification (current working tree vs. an older build)

| Check | Result |
|---|---|
| Rendered from the dev server, not `dist/` | ✅ `/@react-refresh` is injected and modules load from `/src/main.tsx`. The `dist/` bundle (`index-BNhp55SU.js`) was **not** used. |
| Served `src/data/veronData.ts` has the new local hero paths (`/images/hero/hero-0{1,2,3}-*.webp`) | ✅ |
| Served module has the local collection paths and the bonded-trench-coat path | ✅ |
| Served `CollectionsSection.tsx` has the updated alt text ("…sunlit concrete wall") | ✅ |
| The 7 files in `public/images/**` are byte-identical when served | ✅ 7/7 identical (e.g. hero-01 is 93,134 B on disk and served) |
| `<img>` elements in the DOM resolve to the local WebP files | ✅ The hero, collections and trench `currentSrc` are all `http://127.0.0.1:3000/images/...` |
| Service worker controlling the page | ✅ None |

**Conclusion:** the screenshots show the current working tree, including the approved image implementation.

---

## 2. Capture conventions (read before diffing against Next.js)

- **The hero autoplay is paused.** After the initial capture, the script clicks Pause and selects slide 01 so every later shot is deterministic. As a result, the control reads **"PAUSED"** in every capture except `00-initial-viewport.png`, where it reads "AUTO". Use the same convention for the Next.js captures.
- **Section crops** (`section-*.png`) are taken in document coordinates at scroll 0. **Viewport shots** (overlays, hover states, sticky nav) show what a user sees at that scroll position.
- **Hover states are captured on desktop only.** Tablet and mobile emulate touch, so `(hover: hover)` is false there and Tailwind v4 `hover:` / `group-hover:` styles never apply. This matches real touch devices.
- **The app's state is pre-seeded:** 2 items in the bag (Trench / Soft Sand / M, Trousers / Warm Ivory / M), 1 wishlisted item (Ribbed Merino-Silk Knit) and 1 past order (VRN-3819). `toast-quick-add.png` shows the bag badge after a Quick Add (3).
- **Fonts load from Google Fonts** (Playfair, Poppins 400/500, Red Hat Mono 400/500, Material Symbols Outlined). All were loaded before capture.

---

## 3. Image-loading failures (recorded separately)

### 3.1 Summary

| | Count per page load |
|---|---|
| Local WebP images (`/images/...`) | 7 requested, **7 × 200 OK** (`image/webp`) |
| Remote `lh3.googleusercontent.com/aida/...` images | **16 requested, 16 failed** |
| Failure mode | 302 redirect to `accounts.google.com/ServiceLogin?continue=https://lh3.google.com/rd-aida/...`, then `net::ERR_BLOCKED_BY_ORB`. The URLs are behind a Google sign-in, so they will never load for anonymous visitors. |
| Other | `GET /favicon.ico` returns 404 (there is no favicon) |
| JS errors / exceptions | None (console only shows Vite HMR connection messages and the React DevTools notice) |

The same result appeared at every viewport. Each failure renders the `ResilientImage` fallback: a sand gradient, the VÉRON mark and a mono uppercase label. **The fallback is the current baseline appearance** for these slots.

### 3.2 Where failures are visible (DOM fallback placeholders)

| Section | Slot | Fallback label shown | Box ratio |
|---|---|---|---|
| Featured Pieces | Cropped Studio Blazer: primary + hover-alt image | `CROPPED STUDIO BLAZER` | 3:4 |
| Featured Pieces | Ribbed Merino-Silk Knit: primary + hover-alt image | `RIBBED MERINO-SILK KNIT` | 3:4 |
| Featured Pieces | Pleated Poplin Trousers: primary + hover-alt image | `PLEATED POPLIN TROUSERS` | 3:4 |
| Brand Story | `COLLECTION_IMAGES.brandStory` | `VÉRON PARIS ATELIER` | 4:3 |
| 3D Atelier | `COLLECTION_IMAGES.sculpture3d` stage | `SILK PEARL` | ≈1.43 desktop / 1.31 tablet / 1:1 mobile |
| Social Lookbook | look-1 … look-4 | `PARIS, 3E ARRONDISSEMENT` · `MILAN TEXTILE WORKSHOP` · `SEOUL, YONGSAN-GU` · `PARIS ATELIER` | 1:1 |
| Bag drawer | Pleated Poplin Trousers thumbnail | `PLEATED POPLIN TROUSERS` | 3:4 |
| Wishlist / Search / Lookbook modal | Thumbnails of every product except the Trench | product-name labels | 3:4 / 1:1 |

That makes 12 fallback slots on the page at rest. The remaining 4 failed requests per load come from images that are requested and then replaced by a fallback (for example, products outside the default 4-piece view, such as the Draped Silk Poplin Dress and the Modular Utility Blouson). Google's redirect rewrites the URL tokens, so the failing requests cannot be matched one-to-one to `veronData.ts` lines by URL. The table above is built from the DOM instead.

### 3.3 Images that load (local)

| Asset | Natural px | Natural ratio | Rendered box (D / T / M) | Box ratio (D / T / M) | Fit / position |
|---|---|---|---|---|---|
| hero-01-architectural-form.webp | 1671×941 | 1.776 | 1342×755 / 718×449 / 325×406 | 16:9 / 16:10 / 4:5 | cover, 50% 0% |
| hero-02-street-culture.webp | 1672×941 | 1.777 | same as hero-01 | same | cover, 50% 0% |
| hero-03-edition-04.webp | 1672×941 | 1.777 | same as hero-01 | same | cover, 50% 0% |
| collection-women.webp | 716×941 | 0.761 | 541×722 / 720×960 / 327×436 | 3:4 | cover, center |
| collection-men.webp | **932×452** | **2.062 (landscape)** | 427×569 / 398×530 / 327×436 | 3:4 (portrait) | cover, center |
| collection-new-arrivals.webp | 932×469 | 1.987 | 771×433 / 720×405 / 327×184 | 16:9 | cover, center |
| bonded-trench-coat/primary.webp | 1086×1448 | 0.750 | 316×421 / 346×461 / 325×433 | 3:4 | cover, center |

Notes for migration (observations only, nothing was changed):
- **The Men collection image is landscape (2.06:1) in a 3:4 portrait slot**, so only about 36% of its width is visible. The crop looks acceptable at present (`section-03-collections.png`), but `next/image` with `fill` and `object-cover` has to reproduce it exactly.
- **The mobile hero** places a 16:9 source in a 4:5 frame with `object-top`, so about 45% of the image width is visible (`mobile/hero-slide-0*.png`).
- The trench **hover-alt image is the same file as the primary image**, so hovering shows the border and scale change but no visible image swap.
- At DPR 1 every local source is ≥ its rendered box. At DPR 2, the hero (1671 px source vs. 2684 px needed on desktop) and collection-women/new-arrivals would be upscaled. This is useful input for `sizes` and quality settings in `next/image`.

---

## 4. Typography (computed)

| Role | Element | Family | Size / line-height | Weight | Tracking | Case | Colour |
|---|---|---|---|---|---|---|---|
| Hero title | `h1` | Playfair | **72/76** desktop · **32/38** tablet + mobile | 500 | −1.5px · −0.5px | — | #252525 |
| Brand Story title | `h2` | Playfair | **56/62** desktop · **30/36** below `lg` | 500 | −1px · −0.5px | — | #252525 |
| Section titles (Collections, Featured, Atelier, Trending, Seen in Motion, Newsletter) | `h2` | Playfair | **40/46** desktop · **28/34** below `lg` | 500 | −0.5px · −0.25px | — | #252525 |
| Card titles / pull quote | `h3`, `p` | Playfair | 28/34 | 500 | −0.25px | — | #252525 |
| Wordmark (header + footer) | `span` | Playfair | 28/34 | 500 | +1.4px (header) / −0.25px (footer) | — | #252525 |
| Hero body | `p` | Poppins | 16/26 | 400 | normal | — | #615E57 |
| Body / footer links | `p`, `a`, `button` | Poppins | 14/22 | 400 | 0.1px | — | #615E57 / #252525 |
| Product name | `button` | Poppins | 15/22 | 500 | 0.1px | — | #252525 |
| CTA labels | `span` | Poppins | 13/18 | 500 | 0.8px (hero) / 1.3px | UPPER | #FFFFFF on #7F3015 |
| Nav links, filter chips, badges, footer headings | `a`, `button`, `span` | Poppins | 11/16 | 500 | 1.1–1.2px | UPPER | #252525 · active #7F3015 |
| Slide index, eyebrow labels | `span` | Red Hat Mono | 13/18 · 11/16 | 500 · 400 | 1.3px · 1.1px | UPPER | #7F3015 |
| Prices, specs | `span`, `p` | Red Hat Mono | 13/18 | 500 | 0.2px | — | #252525 |
| Meta (counts, "Paused") | `span` | Red Hat Mono | 11/16 | 400 | 0.5px | varies | #615E57 |

Responsive switch: every `*-mobile` type token applies below the `lg` breakpoint (1024px), so **tablet (768) uses the mobile type scale**.

Font faces that actually loaded: Playfair (variable 400–700 normal), Poppins 400 and 500, Red Hat Mono 400 and 500, Material Symbols Outlined. Poppins 300 and 600 and Playfair italic are requested but never used on the page.

---

## 5. Colours in use (computed)

| Token | Hex | Where |
|---|---|---|
| light-surface / warm-ivory | `#F7F5F0` | page, hero, Atelier, footer; header at 85% opacity + backdrop blur |
| pure-white / surface-container-lowest | `#FFFFFF` | Featured section, Newsletter, cards, buttons |
| soft-sand / surface-container-highest | `#E8E2D9` | Brand Story section |
| surface-container-low | `#F9F3EA` | Seen in Motion section |
| deep-charcoal / on-surface | `#252525` | primary text, Quick Add, active filter chip, toast |
| muted-grey / on-surface-variant | `#615E57` | secondary text |
| light-primary | `#7F3015` | primary CTA, active nav, eyebrows, bag badge, wishlist dot |
| primary-container / accent | `#9E472A` | CTA hover, terracotta swatch |
| outline-variant | `#DCC1B9` | hairlines (used at 30–60% opacity) |
| Fallback label colour | primary at 60% (`oklab(0.418 0.091 0.072 / 0.6)`) | VÉRON mark in image fallbacks |
| Overlay scrims | `#252525` at 45–55% + `backdrop-blur-xs` | drawers and modals |

---

## 6. Spacing and layout (computed)

Container: `max-width: 1440px`, horizontal padding **48px at ≥ lg** and **24px below**. Section vertical padding is **96px at ≥ lg** and **32px below**. The hero is an exception: 32px top and 96px bottom (desktop), 32px top and bottom below `lg`. The footer uses 96px top and 32px bottom on desktop. The newsletter container is 768px wide. The header is 81px tall (80px + 1px border) and sticky.

| Section | Desktop top / height | Tablet top / height | Mobile top / height |
|---|---|---|---|
| Header | 0 / 81 | 0 / 81 | 0 / 81 |
| Hero | 81 / 1154 | 81 / 844 | 81 / 959 |
| Seasonal Collections | 1235 / 1554 | 925 / 2450 | 1040 / 2051 |
| Featured Pieces | 2789 / 917 | 3375 / 1428 | 3091 / 2646 |
| Brand Story | 3707 / 770 | 4803 / 892 | 5738 / 685 |
| 3D Atelier | 4477 / 753 | 5695 / 1048 | 6423 / 931 |
| Trending capsules | 5230 / 530 | 6743 / 524 | 7354 / 1018 |
| Seen in Motion (Lookbook) | 5760 / 617 | 7267 / 879 | 8372 / 526 |
| Newsletter | 6377 / 402 | 8146 / 250 | 8898 / 338 |
| Footer | 6779 / 421 | 8396 / 559 | 9236 / 995 |
| **Total page height** | **7200** | **8955** | **10231** |

Grid behaviour (columns / gap):

| Area | Desktop | Tablet | Mobile |
|---|---|---|---|
| Header | 3 equal columns, gap 16 | 3 columns | 3 columns (98px each) |
| Hero copy band | 12 columns (7 / 5 split), gap 24 | 1 column | 1 column |
| Collections | 12 columns, gap 32 (Women left; Men + quote nested in a 7-column grid; New Arrivals 16:9) | 1 column, Men + quote in a nested 7-column grid | 1 column |
| Featured products | **4 × 318px**, gap 24 | **2 × 348px** | **1 × 327px** |
| Brand Story / 3D Atelier | 12 columns, gap 32 | 1 column | 1 column |
| Atelier spec pair | 2 columns, gap 16 | 2 columns | 2 columns |
| Trending capsules | 3 columns, gap 32 | 3 × 219px | 1 column |
| Lookbook tiles | 4 × 318px, gap 24 | 2 × 352px, gap 16 | 2 × 155.5px, gap 16 |
| Footer | 12 columns (4 groups), gap 32 | 2 columns | 1 column |

Horizontal overflow: **none** at any viewport (`scrollWidth == clientWidth`).

---

## 7. Responsive behaviour and visual observations

| Behaviour | Desktop | Tablet | Mobile |
|---|---|---|---|
| Primary nav | Inline links, active underline in #7F3015 | Hamburger → inline expanding panel | Hamburger → inline expanding panel |
| Header utilities | Search, Account, Wishlist (with dot), Bag pill | Search, Account, Wishlist, Bag | **Search + Bag only.** Wishlist and Account move into the menu ("WISHLIST (1)", "CLIENTELE") |
| Hero frame ratio | 16:9 | 16:10 | 4:5 |
| Hero orbital ring chip | Shown | Shown | Hidden (`md:flex`) |
| Hero tab labels | "01 ARCHITECTURAL FORM" etc. | Shown | Numbers only |
| Hero CTAs | Side by side, right-aligned | Side by side, left-aligned | Stacked, left-aligned |
| Hero title | 2 lines, 72px | 1 line, 32px | 2 lines, 32px |
| Hover effects | Active | Not applied (touch) | Not applied (touch) |

**Defects in the current baseline (recorded only, not fixed):**
1. **Mobile 375px: the header wordmark collides with the search icon.** "VÉRON" (Playfair 28px, +1.4px tracking, plus a 22px mark) is wider than its ~98px centre column, so it runs into the right-hand utility column. See `mobile/section-01-navigation.png` and `mobile/nav-mobile-menu-open.png`.
2. **12 broken image slots** fall back to placeholders (section 3).
3. **The trench hover state has no image swap**, because the alt image is the same file as the primary.
4. **`/favicon.ico` returns 404.**

---

## 8. Interactive states captured

| State | Desktop | Tablet | Mobile |
|---|---|---|---|
| Initial viewport (autoplay running) | ✅ | ✅ | ✅ |
| Hero slides 01 / 02 / 03 (settled) | ✅ | ✅ | ✅ |
| Hero mid-transition | ⚠️ see note | ⚠️ | ⚠️ |
| Nav hover ("Shop") | ✅ | n/a | n/a |
| Nav active-on-scroll (Shop, About) | ✅ | — | — |
| Mobile menu open | n/a | ✅ | ✅ |
| Sticky header over content | ✅ | ✅ | ✅ |
| Product cards at rest | ✅ | ✅ | ✅ |
| Product card hover (1st and 3rd card) | ✅ | n/a (touch) | n/a (touch) |
| Collection card hover / Lookbook tile hover | ✅ | n/a | n/a |
| Product modal (Bonded Trench Coat) | ✅ | ✅ | ✅ |
| Bag drawer | ✅ | ✅ | ✅ |
| Wishlist drawer | ✅ header icon | ✅ header icon | ✅ via mobile menu |
| Search modal / Account drawer / Lookbook modal | ✅ | ✅ | ✅ |
| Quick Add toast + badge increment | ✅ | ✅ | ✅ |

⚠️ **Hero transition limitation:** `hero-transition-03-to-01-320ms.png` was meant to capture the frame 320 ms after Next was clicked. On inspection, the image shows slide 01 already fully settled. The clipped beyond-viewport capture takes longer than the 900–950 ms opacity/clip-path transition, so the frame shows the end state. Treat it as a second "slide 01" capture, **not** a transition frame. For a migration diff, compare the transition timings from `src/index.css` instead: opacity 900ms, clip-path `inset(0 0 0 6%)→0` over 950ms, scale 1.04→1 over 5500ms, copy fade/translate 360ms with a 180ms swap delay, and 5.5s autoplay. If needed, a frame-accurate capture can be added with a screencast in a follow-up.

The product modal and drawers fit inside the viewport at every size, so no "scrolled" variants were produced.

---

## 9. Screenshot index

Every file is under `screenshots/<viewport>/`. All three viewports share the same names, except the desktop-only hover and nav shots and the tablet/mobile-only menu shots.

| File | Content |
|---|---|
| `00-initial-viewport.png` | First paint above the fold, autoplay on |
| `00-full-page.png` | Entire page, slide 01, paused |
| `section-01-navigation.png` … `section-10-footer.png` | Navigation, Hero, Collections, Featured, Brand Story, 3D Atelier, Trending capsules, Social Lookbook, Newsletter, Footer |
| `hero-slide-01/02/03.png` | Each campaign slide, settled |
| `hero-transition-03-to-01-320ms.png` | See limitation above |
| `nav-hover-shop.png`, `nav-active-shop-on-scroll.png`, `nav-active-about-on-scroll.png` | Desktop nav states |
| `nav-mobile-menu-open.png`, `nav-sticky-on-scroll.png` | Tablet/mobile nav states |
| `product-card-rest.png`, `product-card-hover.png`, `product-card-hover-3rd.png` | Product card states |
| `collection-card-hover.png`, `lookbook-tile-hover.png` | Desktop hover states |
| `modal-product.png`, `modal-search.png`, `modal-lookbook.png` | Modals |
| `drawer-bag.png`, `drawer-wishlist.png`, `drawer-account.png` | Drawers |
| `toast-quick-add.png` | Quick Add feedback |

The full machine-readable manifest, with labels, is `baseline-data.json → manifest`.

---

## 10. Scope compliance

- No application source, assets, package files, Git configuration or identity were modified. Nothing was installed, committed or pushed.
- The only files added are in this folder: `qa/visual-baseline/vite-2026-11-30/`. The folder is untracked.
- No new dev server was started. Vite refused a second instance because of its project lock, so capture used the user's existing server on port 3000, which section 1 confirms is serving the current tree.
- The temporary headless Chrome profile was created in the OS temp directory and deleted afterwards.
