# VÉRON — Plan: Replacing the 16 Broken Image References

**Status:** Proposal, awaiting approval. No images have been generated, downloaded or replaced.
**Date:** 2026-11-30
**Reference baseline:** `qa/visual-baseline/vite-2026-11-30/` (read-only; see `BASELINE-REPORT.md` §3)

---

## 1. Problem

`src/data/veronData.ts` still holds **16 hot-linked `lh3.googleusercontent.com/aida/...` URLs**. Every one of them redirects to a Google sign-in page and is blocked by the browser (`net::ERR_BLOCKED_BY_ORB`), so `ResilientImage` shows its sand placeholder instead. The 7 images already in `public/images/` load correctly and set the style that new assets must match.

| # | Data key | Visible in | Placeholder in baseline |
|---|---|---|---|
| 1 | `cropped-studio-blazer.image` | Featured card, modal "Front", search, bag/wishlist thumbs | `CROPPED STUDIO BLAZER` |
| 2 | `cropped-studio-blazer.altImage` | Card hover layer, modal "Detail" | same |
| 3 | `ribbed-merino-silk-knit.image` | Featured card, modal, wishlist (pre-seeded), search | `RIBBED MERINO-SILK KNIT` |
| 4 | `ribbed-merino-silk-knit.altImage` | Card hover, modal "Detail" | same |
| 5 | `pleated-poplin-trousers.image` | Featured card, modal, bag (pre-seeded), search | `PLEATED POPLIN TROUSERS` |
| 6 | `pleated-poplin-trousers.altImage` | Card hover, modal "Detail" | same |
| 7 | `draped-silk-atelier-dress.image` | "Shop All Pieces" grid, Women/New Arrivals filters, search | `DRAPED SILK POPLIN DRESS` |
| 8 | `draped-silk-atelier-dress.altImage` | Card hover, modal "Detail" | same |
| 9 | `modular-utility-blouson.image` | "Shop All Pieces" grid, Men/New Arrivals filters, search | `MODULAR UTILITY BLOUSON` |
| 10 | `modular-utility-blouson.altImage` | Card hover, modal "Detail" | same |
| 11 | `COLLECTION_IMAGES.brandStory` | Brand Story section | `VÉRON PARIS ATELIER` |
| 12 | `COLLECTION_IMAGES.sculpture3d` | 3D Atelier stage (all three finishes) | `SILK PEARL` / finish name |
| 13 | `SOCIAL_LOOKS[0]` look-1 | Lookbook tile + Lookbook modal | `PARIS, 3E ARRONDISSEMENT` |
| 14 | `SOCIAL_LOOKS[1]` look-2 | same | `MILAN TEXTILE WORKSHOP` |
| 15 | `SOCIAL_LOOKS[2]` look-3 | same | `SEOUL, YONGSAN-GU` |
| 16 | `SOCIAL_LOOKS[3]` look-4 | same | `PARIS ATELIER` |

**Optional item 17 (not broken):** `bonded-trench-coat.altImage` deliberately reuses `primary.webp`, so the trench has no hover swap and no real "Detail" view (baseline known issue #3). It is specified below so the whole catalogue can be finished in one pass, but it is **not** part of the 16.

---

## 2. House style (derived from the approved local images)

Two families of images exist, and every new image belongs to exactly one of them.

**A. Product packshots (studio).** Reference: `public/images/products/bonded-trench-coat/primary.webp`.
- Ghost-mannequin / invisible-form presentation: garment front-facing, centred, no model, no props.
- Seamless warm sand backdrop with a gentle vertical gradient, measured on the trench file: **top ≈ `#EADCCE`, centre ≈ `#EDE3D7`, bottom ≈ `#F2E8DE`**. New packshots must sample within ±3 RGB of these values so cards sit side by side without visible tone steps.
- Soft, diffuse key light from the upper left, a faint contact shadow below the hem and no hard shadows. Neutral white balance (no cool cast).
- Garment occupies about 70–75% of the frame height, with about 8% top margin above the collar and the hem clear of the bottom edge. This matches the trench, so `object-cover` at 3:4 crops nothing important.
- Leave the top-left (about 160×60 px at 1086 wide) and top-right (about 60×60 px) corners free of detail: the badge and wishlist button sit there.

**B. Editorial (on location).** References: `public/images/hero/*.webp` and `public/images/collections/*.webp`.
- Natural, warm afternoon sunlight with soft long shadows; limestone, travertine and pale concrete architecture.
- Palette limited to ivory, sand, charcoal/black and terracotta accents. Desaturated, warm-neutral grade with lifted blacks and no teal/orange look.
- Models are the same adult cast as the hero and collection images where people appear (one dark-haired man, one dark-haired woman), so the campaign reads as one shoot.
- Branding: the VÉRON wordmark or V-mark may appear on architecture or labels, as it does in the hero. **No third-party logos, no real-person likenesses and no recognisable real storefronts.**

**Technical rules (all images):** sRGB, 8-bit, WebP (quality 80–82), EXIF/GPS stripped, no baked-in text other than the VÉRON mark, and no borders or rounded corners (the CSS adds them).

---

## 3. Per-image specifications

"Largest render" is the biggest CSS box the slot reaches across the three baseline viewports. Minimum resolution is that box at 2× density, rounded up. The target is the size to export.

### 3.1 Featured Pieces — primary packshots (style A)

Slot: `aspect-[3/4]`, `object-cover`, centred. Largest render is **448×597** (product modal, desktop); cards are 316–348 wide.
**Aspect ratio 3:4 · Minimum 900×1200 · Target 1086×1448 (identical to the trench) · Budget ≤ 80 KB.**

| # | Product | Intended content | Colourway to shoot (default swatch) | Notes |
|---|---|---|---|---|
| 1 | Cropped Studio Blazer | Box-cut **cropped** single-breasted jacket, front view, buttoned; floating shoulder, hem ending at the high hip | **Deep Charcoal `#252525`** | Dark garment on the light sand ground: keep the lapel and seam detail readable with no crushed blacks (shadow detail ≥ L* 12) |
| 3 | Ribbed Merino-Silk Knit | Crew or funnel-neck sweater with a **diagonal** rib and a subtle silk sheen, front view, sleeves relaxed at the sides | **Burnished Terracotta `#9E472A`** | Must read as the same terracotta as the swatch dot; check the colour against the swatch on screen |
| 5 | Pleated Poplin Trousers | Wide-leg trousers with **deep double pleats**, crisp poplin, full length, front view, hidden waist cinch | **Warm Ivory `#F7F5F0`** | Ivory on sand has low contrast, so use a slightly stronger contact shadow and gentle edge definition to separate garment from ground |
| 7 | Draped Silk Poplin Dress | **Asymmetrical bias-cut** dress with a cascading drape on one side, full length on an invisible form | **Warm Ivory** with a terracotta accent (the swatches are Ivory + Terracotta; the data's alt mentions "ivory and terracotta") | The longest garment: keep the hem inside the frame at 3:4 by allowing about 80% height usage |
| 9 | Modular Utility Blouson | Technical blouson: raglan sleeves, gusseted chest pockets, matte anodised hardware, bonded-nylon surface with a soft sheen | **Deep Charcoal** | Same dark-garment rule as the blazer |

### 3.2 Secondary / hover / "Detail" images (style A, close-up variant)

Shown two ways. The card hover layer fades in over the primary (500 ms opacity crossfade plus a 1.03 scale), and the modal "Detail" tab swaps it in. **Same 3:4 slot, minimum 900×1200, target 1086×1448, ≤ 80 KB.**

Rule for a smooth crossfade: same backdrop gradient and white balance as the primary image. The detail can be a closer crop, but the garment's dominant tone should cover a similar area so the fade does not flash.

| # | Product | Intended content (from `altDetail`) |
|---|---|---|
| 2 | Cropped Studio Blazer | "Open styling detail": the same blazer **unbuttoned**, three-quarter turn, showing the unlined French-seam interior and the internal storm-welt pocket |
| 4 | Ribbed Merino-Silk Knit | "Diagonal rib texture close-up": macro crop of the rib structure at the shoulder or neckline, the silk lustre catching raking side light, filling about 90% of the frame |
| 6 | Pleated Poplin Trousers | "Side drape detail": side or ¾ view from waist to knee showing the double pleats breaking and the hidden waist cinch |
| 8 | Draped Silk Poplin Dress | "Fluid drape silhouette in sunlit movement": **exception to style A**, an on-model editorial crop (style B lighting) of the dress in motion against pale limestone. Keep the background bright and warm (≈ `#E8DCCD`–`#F2E8DE`) so the hover crossfade from the sand packshot stays soft |
| 10 | Modular Utility Blouson | Detail of the gusseted chest pocket, raglan seam and anodised zip pull in charcoal. **The current `altDetail` ("Bonded nylon outerwear in warm sand and ivory") describes the old shared image and must be rewritten to match** |
| 17 *(optional)* | Bonded Trench Coat | Back view showing the storm flap and belt, or a close-up of the storm flap and magnetic cuff tab, in Soft Sand on the same backdrop as `primary.webp` |

### 3.3 Brand Story (style B) — item 11

Slot: `aspect-[4/3]`, `object-cover`, centred; desktop `lg:col-span-7`. Largest render is **769×576**.
**Aspect ratio 4:3 · Minimum 1600×1200 · Target 2000×1500 · Budget ≤ 160 KB.**

- **Content** (matches the existing alt text): inside a sunlit Paris atelier, a designer drapes heavy raw-ivory silk on a sculptural dress form. Tall windows cast warm light across limestone or plaster walls; a pattern table, chalk and shears may sit in the background.
- **Background:** warm plaster or limestone (≈ `#D9CBB9`–`#EDE3D7`) with window light, slightly lighter than the section's `#E8E2D9` so the image reads as a window into the space.
- **Composition constraint:** at ≥ 640 px a "Craft Provenance" card (≈ 320×110 px) overlaps the **bottom-right** corner. Place the dress form and designer in the **left two-thirds**, with the bottom-right quarter in low-detail wall or floor.
- **Style:** quiet and documentary rather than posed; the designer's face is partly turned away or in profile (avoids a strong likeness and keeps focus on the craft).

### 3.4 3D Atelier sculpture (style A lighting, object) — item 12

Slot: square stage (`aspect-square`, `max-h-[560px]`, padding 24–32 px), image is `object-contain`. It is **tilted in 3D by the pointer** and filtered per finish:
- Silk Pearl: `brightness 1.03 · contrast 1.02 · saturate 0.96` plus an ivory/white gradient tint.
- Brushed Bronze: `sepia 0.28 · contrast 1.08 · brightness 0.97 · saturate 1.25` plus a terracotta tint.
- Mesh Study: `grayscale 0.65 · contrast 1.16` plus an SVG mesh overlay.

Largest render is about **510×510** (tablet).
**Aspect ratio 1:1 · Minimum 1200×1200 · Target 1440×1440 · Budget ≤ 140 KB.**

- **Content** (matches the existing alt): an abstract, **floating** fabric sculpture of iridescent warm-ivory silk folded with brushed-bronze ribbons, suspended with no visible support. It is an object, not a garment or a person.
- **Background: transparent (WebP with alpha).** With `object-contain`, any baked background would show as a box against the stage's `#F9F3EA`, and the grayscale and sepia filters would shift a baked background away from the stage colour. With alpha, only the sculpture is filtered. Include a very soft, low-opacity drop shadow in the alpha channel to keep a sense of float.
  - *Fallback if alpha is not possible:* a solid **`#F9F3EA`** background, accepting a faint visible square under the Mesh Study and Brushed Bronze filters.
- **Composition:** centred, filling about 70% of the canvas, with ≥ 12% clear margin on every side so the 3D tilt and the dashed orbital ring drawn around it never clip.
- **Tonal range:** mid-tones, highlights below about 95% (the Silk Pearl brightness boost would otherwise blow them out) and a visible bronze hue for the Bronze sepia filter to amplify. Avoid pure white and pure black.

### 3.5 Social Lookbook — "Seen in Motion" (style B) — items 13–16

Slot: `aspect-square`, `object-cover`, tile hover scale 1.04 with a bottom gradient caption overlay. The Lookbook modal shows the same image at `md:col-span-7` of `max-w-3xl`. Largest render is **448×448** (modal); tiles are 156–352.
**Aspect ratio 1:1 · Minimum 1000×1000 · Target 1200×1200 · Budget ≤ 100 KB each.**
Shared rule: on hover, the **bottom 35%** carries the caption over a charcoal gradient, so keep faces and key product detail in the **upper two-thirds**. Style: a slightly more candid "social" feel than the hero, still the same grade and cast.

Each look links to a product (`featuredProductId`) through the modal's "Inspect" button, so **the linked product must be clearly visible and match its packshot colourway**.

| # | Look | Intended content | Linked product to show | Background / setting |
|---|---|---|---|---|
| 13 | look-1 · Paris, 3e Arrondissement | "Bonded Trench Coat styled over raw ivory poplin in Place des Vosges": the female model walking under stone arcades, the trench open over ivory poplin layers | Bonded Trench Coat, **Soft Sand** | Red-brick and stone arcade, warm afternoon light (keep it generic, with no identifiable signage) |
| 14 | look-2 · Milan Textile Workshop | "Saddle-stitched burnished terracotta knitwear & vegetable-tanned leather detailing": a close-up still life of the terracotta knit sleeve beside a hand-stitched tan leather bag on a workbench | Ribbed Merino-Silk Knit, **Terracotta** | Pale wood or travertine workbench with natural side light; no faces |
| 15 | look-3 · Seoul, Yongsan-gu | "Inside the Hannam-dong flagship showroom: suspended brushed-steel rail & limestone plinths": a minimal interior with the charcoal blazer on the rail as the focal garment | Cropped Studio Blazer, **Deep Charcoal** | Limestone plinths and a brushed-steel rail; calm, mostly empty space; ivory walls |
| 16 | look-4 · Paris Atelier | "Edition 04 silhouette study: sculpted raw ivory poplin under afternoon studio skylight" | Pleated Poplin Trousers, **Warm Ivory**. The image **must show the trousers** (full or ¾ figure), so the current alt "Editorial portrait in sculpted ivory hood and slim eyewear" no longer fits and must be rewritten | White-plaster studio under a skylight with a soft overhead beam |

---

## 4. File layout and data changes (on approval)

New files follow the existing `public/images/` convention:

```
public/images/products/cropped-studio-blazer/{primary,detail}.webp
public/images/products/ribbed-merino-silk-knit/{primary,detail}.webp
public/images/products/pleated-poplin-trousers/{primary,detail}.webp
public/images/products/draped-silk-atelier-dress/{primary,detail}.webp
public/images/products/modular-utility-blouson/{primary,detail}.webp
public/images/products/bonded-trench-coat/detail.webp            (optional #17)
public/images/brand/brand-story-atelier.webp
public/images/atelier/fabric-sculpture.webp                      (alpha)
public/images/lookbook/look-01-paris-arcade.webp
public/images/lookbook/look-02-milan-workshop.webp
public/images/lookbook/look-03-seoul-showroom.webp
public/images/lookbook/look-04-paris-atelier.webp
```

The only source edits would be in **`src/data/veronData.ts`**:
1. Replace the 16 remote URLs with the local paths above, plus the trench `altImage` if #17 is approved.
2. Remove the "Unchanged pending…" and "Temporary…" comments that the new files resolve.
3. Update the alt text that no longer describes its image: `modular-utility-blouson.alt` and `.altDetail`, look-4 `alt`, and look-1 `alt` ("ivory technical coat" becomes "Soft Sand bonded trench coat"). Every other alt is updated only if the final image differs from it.

No component, CSS or layout changes. `ResilientImage` stays as the safety net. Converting to `next/image` stays in the Next.js migration plan (Phase 04).

---

## 5. Sourcing decision needed

How the images are produced is not decided yet and needs your call before implementation:
- **(a) AI-generated**, in the same way as the existing hero and collection images. This is fastest and matches the current cast and grade, but consistency of garment details between the primary, detail and lookbook images must be checked by eye.
- **(b) Commissioned or own photography** to these specs.
- **(c) Licensed stock.** Not recommended: the garments would not match the product descriptions, and the cast would not match the hero.

Whichever route is chosen, keep a provenance or licence note per file, for example in `public/images/CREDITS.md`.

---

## 6. Verification (after implementation)

1. Copy `capture.mjs` into a **new** folder (for example `qa/visual-baseline/vite-<date>-images/`) and run it there. The approved baseline folder stays untouched.
2. Acceptance criteria:
   - 0 failed image requests and 0 `div[role=img]` fallbacks at all three viewports.
   - No change in section heights or page height compared with the baseline. Slots are fixed-ratio, so any drift means a layout regression.
   - Hover crossfade shows no tone flash on the 5 (or 6) products, checked on desktop.
   - 3D Atelier shows no visible square under all three finishes.
   - Lookbook captions stay legible over every image.
   - The terracotta, charcoal and ivory garments match their swatches by eye.
   - Total new image weight ≤ about 1.6 MB.
3. Baseline known issues (mobile header overlap, favicon 404) remain out of scope and stay documented.

---

## 7. Out of scope

- Fixing the mobile header overlap, adding a favicon, or any redesign.
- Adopting `next/image`, adding responsive `srcset`, or re-hosting images on a CDN (Next.js Phase 04).
- Changing the existing 7 local images, including the known landscape-in-portrait crop of `collection-men.webp`.
