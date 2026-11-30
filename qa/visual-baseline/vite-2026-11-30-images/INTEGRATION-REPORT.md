# VÉRON — Asset integration QA report (P01–P17)

**Date:** 2026-11-30
**Scope:**
- 17 approved images published to `public/images/`.
- 16 Google AI Studio URLs removed from `src/data/veronData.ts`.
- Alt text and descriptions updated per the image QA report §7.

**Reference baseline:** `../vite-2026-11-30/`. It is read-only and was not modified.

## Result

**Pass.** There is no layout change, every image loads, and nothing is fetched remotely.

| Check | Desktop 1440×900 | Tablet 768×1024 | Mobile 375×812 |
|---|---|---|---|
| Page height, baseline → now | 7200 → 7200 | 8955 → 8955 | 10231 → 10231 |
| Sections whose height changed | 0 | 0 | 0 |
| Images on page, loaded | 20 of 20 | 20 of 20 | 20 of 20 |
| Fallback placeholders, baseline → now | 12 → 0 | 12 → 0 | 12 → 0 |
| Failed requests, baseline → now | 33 → 1 (favicon) | 32 → 0 | 32 → 0 |
| `integration-checks.mjs` | 43 of 43 | 43 of 43 | 43 of 43 |

### Integration checks

The checks cover:
- **All 6 products:** card primary image, hover layer, and the product modal's Front and Detail views.
- **Brand Story:** P11 at its native 1131×848.
- **3D Atelier:** P12 at its native 1024×1024 under all three finishes. The served WebP keeps its alpha: corners are 0, and the soft shadow inside the loop is preserved.
- **Lookbook:** all 4 looks, tile and modal.
- **Search:** modal thumbnails.
- **Whole page:** no fallback placeholders, and no failed or remote requests.

### Visual review (by eye)

- The Featured, Shop All, hover and modal images match their products.
- The trench hover now shows the P17 back view.
- Lookbook captions are legible.
- The Atelier shows no visible square under any finish.
  - The tinted rectangle under Bronze and Mesh Study is the app's existing overlay.
  - The faint rim inside the loop is the accepted P12 note.

### Encoding

- **Tool:** headless Chrome canvas WebP encoder.
- **Quality:** 0.82 for PNG sources, 0.85 for JPG sources. Dimensions are native.
- **Weight:** 8.5 MiB of sources became **899 KiB** published.
- **Fidelity:** PSNR against the source is 37.9–48.0 dB.
- **P12 alpha:** identical to the source PNG at every pixel.
- **Per-file details:** sizes and checksums are in `public/images/CREDITS.md`.

## Known issues (out of scope; for a separate UI bug-fix phase)

- `favicon.ico` returns 404.
- The hero images (≈16:9) and two collection images are cropped by slots with a different aspect ratio. This was already documented in the baseline report.
- Mobile header overlap, already documented in the baseline report.
- Two files are above the plan's size guide: P04 (237 KiB) and P14 (122 KiB). They were kept as approved.

## Files in this folder

| File | Purpose |
|---|---|
| `capture.mjs` | Unmodified copy of the baseline capture script |
| `integration-checks.mjs` | Per-asset functional checks |
| `compare-to-baseline.mjs` | Compares this capture against `../vite-2026-11-30/baseline-data.json` |
| `baseline-data.json`, `integration-data.json`, `comparison.json` | Raw results |
| `screenshots/`, `integration/` | 83 capture screenshots and 37 integration screenshots (kept locally; only a representative subset is intended for Git) |

**To reproduce:** start the dev server on port 3000, then run each of these from this folder:
- `node capture.mjs`
- `node integration-checks.mjs`
- `node compare-to-baseline.mjs`
