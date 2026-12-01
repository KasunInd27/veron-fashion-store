# VÉRON 2.0 — Image & Video Asset Requirements Catalogue

| | |
|---|---|
| **Document ID** | AST-V2-00 |
| **Version** | 0.1 (Dimensions and composition are refined in Phase 2 once the layout grid is approved) |
| **Date** | 2026-12-02 |
| **Phase 0 deliverable** | 13 Image and video asset requirements catalogue |

## 1. Process

1. Before any asset-dependent task starts, an **ASSET REQUEST** block is issued (format in §5) listing the IDs, specs and generation prompts.
2. You generate the assets (ChatGPT, Gemini or similar) and deliver them **outside the repo** (for example in `C:\SLIIT\Projects\VÉRON-image-staging\`), with the tool or model used and the date.
3. QA: dimensions, framing, safe areas, artefacts (hands, fabric, text), brand consistency, file size. Results are recorded in a QA note.
4. After your approval, assets are encoded (WebP/AVIF for images, H.264 MP4 + poster for video), placed under `public/images/…` or uploaded to R2, and recorded in `public/images/CREDITS.md` with a SHA-256.
5. **Placeholders**: only where you approve them. They are visibly marked (a neutral block with the "PLACEHOLDER · AST-ID" label), tracked here with status `PH`, and never shipped to production.

**Rules for all generated imagery:** original VÉRON styling; no real or identifiable people; no celebrity likeness; no third-party logos or brand marks; no Libera imagery as input; diverse adult models; consistent light, colour grade and wardrobe palette (to be fixed in the Phase 2 brand direction: neutral whites, black, stone, tan and leather browns).

## 2. Existing approved assets (protected; reuse candidates)

| File (public/images) | Current use | v2 reuse candidate |
|---|---|---|
| `hero/hero-01-architectural-form.webp`, `hero-02-street-culture.webp`, `hero-03-edition-04.webp` | Hero slides | Evaluate as editorial or secondary images. They probably don't meet the "male + female models campaign" brief for slides 1 and 3. |
| `collections/collection-men.webp`, `collection-women.webp`, `collection-new-arrivals.webp` | Collection tiles | Category tiles or editorial blocks |
| `products/<6 products>/{primary,detail}.webp` | Product cards and modal | Seed catalogue products (Women and Men) |
| `lookbook/look-01…04.webp` | Social lookbook | Shop the Look candidates (need product mapping) |
| `brand/brand-story-atelier.webp`, `atelier/fabric-sculpture.webp` | Brand story, 3D section | About page, editorial |

These files are never re-encoded, renamed or replaced in place. Derivatives (if needed) are new files.

## 3. Catalogue

Status: `REQ` requested · `PH` placeholder in use · `DLV` delivered · `APP` approved · `EX` existing asset reused.
Priority: P1 needed for Phase 6 homepage · P2 Phase 7 catalogue · P3 Phase 11–12 · P4 polish.

| Asset ID | Page / section | Type | Subject / model requirements | Composition | Aspect (desktop / mobile) | Recommended px (desktop / mobile) | Format | Prio | Status |
|---|---|---|---|---|---|---|---|---|---|
| AST-HERO-01 | Home hero slide 1: seasonal promotion | Photo | Male + female adult models in VÉRON outerwear and tailoring, confident editorial pose | Models right-of-centre; clean negative space left (desktop) / top (mobile) for headline + CTA | 16:9 / 4:5 | 2880×1620 / 1200×1500 | WebP/AVIF | P1 | REQ |
| AST-HERO-02 | Home hero slide 2: **AI Virtual Try-On** | Photo or composite visual | One adult model; visual narrative *Upload → Try → Shop* (e.g. split frame: plain photo ↔ styled look; UI chrome is added in code, **not** baked into the image) | Subject centred-right; left third clean for the 3-step copy | 16:9 / 4:5 | 2880×1620 / 1200×1500 | WebP/AVIF | P1 | REQ |
| AST-HERO-03 | Home hero slide 3: new season | Photo | Group of 2–3 adult models in the new collection, outdoor/architectural setting | Wide; horizon low; headline space top-left | 16:9 / 4:5 | 2880×1620 / 1200×1500 | WebP/AVIF | P1 | REQ |
| AST-VID-01 | Home full-width campaign video | Video, 10–20 s seamless loop, **no audio** | Male + female models walking/turning, fabric movement | Subject within the central 60% (safe crop for mobile) | 16:9 / 9:16 | 1920×1080 / 1080×1920 | MP4 H.264 (≤ 6 MB desktop, ≤ 4 MB mobile) + WebM optional + poster JPG/WebP | P1 | REQ |
| AST-EDIT-MEN | Home: before/after Men's rail | Photo | Male model(s), menswear look | Full-bleed, subject offset | 21:9 / 4:5 | 2880×1234 / 1200×1500 | WebP | P1 | REQ |
| AST-EDIT-01 | Home: large editorial after Men's rail | Photo | Couple / mixed models, campaign mood | Full-bleed landscape | 21:9 / 4:5 | 2880×1234 / 1200×1500 | WebP | P1 | REQ |
| AST-EDIT-02, -03 | Home: two side-by-side editorial images after Women's rail | Photo pair | Women's and leather/accessories focus; matched light | Two portraits that pair visually | 4:5 each (stacked on mobile) | 1440×1800 each | WebP | P1 | REQ |
| AST-CAT-MEN/WOMEN/KIDS/LEATHER/NEW | Category tiles, mega-menu images, PLP banners | Photo | Category-representative look; **kids: child models are not recommended for AI generation; use flat-lay or product-only imagery** | Centred subject, text-safe bottom third | 4:5 (tile) + 3:1 (PLP banner) | 1200×1500 + 2400×800 | WebP | P1–P2 | REQ (men/women/new: EX candidates) |
| AST-LOOK-01…04 | Shop the Look | Photo | Full outfit on adult model, every garment identifiable as a catalogue product | Full body, plain or editorial background, nothing cropped that must be hotspotted | 4:5 | 1600×2000 | WebP | P3 (P1 if on homepage) | EX candidates + REQ |
| AST-PRD-{sku}-{1…5} | PDP gallery, product cards | Photo | 1 front (on-model or ghost mannequin), 2 back, 3 detail/texture, 4 on-model alternate (hover image), 5 lifestyle (optional) | Consistent background (#F5F5F3-ish), consistent crop and head-room across the catalogue | 4:5 | 1600×2000 (zoom-capable) | WebP/AVIF | P2 | REQ (6 EX) |
| AST-SWATCH-{colour} | Colour swatches | Generated in code from hex | — | — | — | — | — | — | n/a |
| AST-VTO-GARMENT-{sku} | Try-on garment input | Photo | Garment alone, flat-lay or ghost mannequin, front, no model, no occlusion | Plain light background, full garment visible | 3:4 | 1536×2048 | PNG/JPG (provider input) | P3 | REQ |
| AST-VTO-DEMO-01…03 | Try-on demo/onboarding examples | Photo | Adult, synthetic (AI-generated) or consenting person; front-facing, neutral pose, arms slightly away from body | Full or ¾ body, even light | 3:4 | 1536×2048 | JPG | P3 | REQ |
| AST-PROMO-01, -02 | Additional promotions (homepage §12, announcement) | Photo / graphic | Seasonal offer imagery (text added in code) | Text-safe areas | 16:9 / 1:1 | 2400×1350 / 1200×1200 | WebP | P2 | REQ |
| AST-BRAND-LOGO | Header, footer, emails, favicon | **Vector wordmark (not AI-generated)** | "VÉRON" wordmark, monochrome, accent É | — | — | SVG + 512 PNG + ICO | SVG | P1 | REQ (design task, Phase 2) |
| AST-OG-01 | Social sharing (default) | Graphic | Logo + campaign crop | Centred | 1.91:1 | 1200×630 | JPG/PNG | P4 | REQ |
| AST-EMAIL-HDR | Email header | Graphic | Wordmark on white | — | 3:1 | 1200×400 (shown at 600) | PNG | P3 | REQ |
| AST-EMPTY-* | Empty states (cart, wishlist, search) | Illustration or photo crop | Minimal | — | 1:1 | 800×800 | WebP/SVG | P4 | REQ |

## 4. Responsive delivery rules
- Every hero and editorial image has **separate desktop and mobile art** (art direction via `<picture>`), not just a crop.
- Text is never baked into imagery (accessibility, localisation, retina sharpness).
- Budgets (to finalise in Phase 2): hero LCP image ≤ 200 KB at the served size; product card ≤ 80 KB; video poster ≤ 120 KB.

## 5. ASSET REQUEST — format and first request (to be confirmed after the Phase 2 grid is approved)

```
ASSET REQUEST  #AR-01  (before Phase 6)
For: Homepage hero carousel (FS-02)
Items:
  - AST-HERO-01  Hero slide 1 — seasonal promotion — desktop 2880×1620 (16:9), mobile 1200×1500 (4:5)
  - AST-HERO-02  Hero slide 2 — Virtual Try-On — desktop 2880×1620, mobile 1200×1500
  - AST-HERO-03  Hero slide 3 — new season — desktop 2880×1620, mobile 1200×1500
Deliver to: C:\SLIIT\Projects\VÉRON-image-staging\AR-01\  (PNG or high-quality JPG, sRGB)
Naming: AST-HERO-01-desktop.png, AST-HERO-01-mobile.png, …
Please include: tool/model used, date, and any prompt changes.
```

**Draft generation prompts** (refine with the Phase 2 brand direction):

- **AST-HERO-01:** "Editorial fashion campaign photograph for a premium minimalist clothing brand. A man and a woman, both adults, standing slightly apart on a pale limestone terrace in soft late-afternoon light. He wears a tailored camel overcoat over a black knit; she wears an ivory wide-leg trouser suit with a dark leather belt. Calm, confident expressions, natural skin texture. Neutral palette of ivory, stone, black and cognac. Generous empty space on the left third of the frame for typography. Shot on a medium-format camera, 50 mm, f/4, subtle film grain, no text, no logos, no watermarks. Aspect ratio 16:9." *(mobile: same scene, vertical 4:5, empty space in the upper third)*
- **AST-HERO-02:** "Clean, premium fashion visual for an AI virtual try-on feature. One adult woman photographed twice side by side in the same studio pose and light: on the left in a plain white T-shirt and jeans, on the right wearing a structured black leather jacket and tailored trousers. Seamless warm-white studio background, soft even light, sharp garment detail, realistic fabric. Calm, minimal, high-end. Keep the left third of the full frame free for text. No text, no UI, no logos, no watermarks. 16:9."
- **AST-HERO-03:** "New-season fashion campaign: three adult models (mixed genders) walking through a modern concrete-and-glass courtyard, wearing layered neutral outerwear, knitwear and leather accessories. Movement in the coats, overcast soft light, cool-neutral grade with warm skin tones. Low horizon, headline space top-left. Editorial, cinematic, realistic. No text, no logos, no watermarks. 16:9."
