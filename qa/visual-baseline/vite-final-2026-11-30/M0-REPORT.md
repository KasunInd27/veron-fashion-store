# VÉRON — M0 Fresh Vite Baseline (pre-Next.js reference)

| | |
|---|---|
| Captured | 2026-11-30 10:20 UTC (`capture.mjs`), followed by `integration-checks.mjs` |
| Branch / commit | `feature/nextjs-migration` @ `439a4c4` (= `staging`; tree identical to `84d8283`) |
| Server | Existing Vite dev server, PID 30348: `node …\VÉRON\node_modules\vite\bin\vite.js --port=3000 --host=0.0.0.0` (this repository) at `http://127.0.0.1:3000` |
| Browser | Headless Chrome 158.0.8127.88 (same build as both earlier baselines), DPR 1, sRGB |
| Viewports | Desktop 1440×900 · Tablet 768×1024 (touch) · Mobile 375×812 (touch) |
| Scripts | `capture.mjs`, `integration-checks.mjs`, `compare-to-baseline.mjs`: unmodified copies from `../vite-2026-11-30-images/`. `pixel-diff.mjs`: new, dependency-free PNG pixel diff (Node `zlib` only). |
| App changes | None. No packages installed; no source, configuration or Vercel changes. |

**This folder is the reference for M3 parity checks.**

## 1. Results

| Check | Expected | Desktop | Tablet | Mobile |
|---|---|---|---|---|
| Page height | 7200 / 8955 / 10231 | **7200** ✅ | **8955** ✅ | **10231** ✅ |
| Images loaded | 20/20 | **20/20** ✅ | **20/20** ✅ | **20/20** ✅ |
| Fallback placeholders | 0 | **0** ✅ | **0** ✅ | **0** ✅ |
| Integration checks | 43/43 | **43/43** ✅ | **43/43** ✅ | **43/43** ✅ |
| Horizontal overflow | 0 | 0 ✅ | 0 ✅ | 0 ✅ |
| Remote image requests | 0 | 0 ✅ | 0 ✅ | 0 ✅ |
| Network failures | known favicon 404 only | `/favicon.ico` 404 (known) | none | none |
| Console errors | favicon only | favicon 404 only | none | none |
| Atelier WebP alpha | corners 0 | `[0,0,0,0]`, centre hole α 22 ✅ | same ✅ | same ✅ |

Overall: `integration-data.json` summary is `{"total":129,"passed":129,"failed":[]}`. **No failures.**

## 2. Differences from the image-integration baseline (`../vite-2026-11-30-images/`)

**Measurements: identical.** At all three viewports, these fields in `baseline-data.json` are equal to the earlier run: `sections`, `typography`, `colors`, `grids`, `images`, `fonts` and page heights. Section height changes: none. The `imageRatioMismatches` notes in `comparison.json` (2 desktop, 5 tablet, 5 mobile) are identical to the earlier run; they are the existing `object-cover` crops of the collection images.

**Pixels: 45 of 83 screenshots and 74 of 99 integration shots are byte-identical.** The rest were pixel-diffed (`pixel-diff-vs-images-baseline.json`). They fall into three groups, none of which is an application change:

| Group | Files | Size of difference | Cause |
|---|---|---|---|
| Heading / wordmark text rasterisation | Most desktop section, nav, hover and toast shots; tablet modal headings | 0.007–0.5 % of pixels, confined to text bounding boxes (e.g. wordmark `688,27–777,48`, "Featured Pieces" `51,133–297,159`) | **Run-to-run rendering variance in the 09:09 image-integration run.** In image-free sections (navigation, trending, newsletter, footer), this M0 capture is **pixel-identical (0 %) to the original 07:30 baseline** (`../vite-2026-11-30/`). The 09:09 run is the outlier. Layout metrics are equal in all three runs. |
| Hero slide / transition timing | `hero-slide-02/03`, `hero-transition-03-to-01-320ms` at all viewports; `nav-mobile-menu-open` (tablet) | Up to 60 % of pixels at low intensity (tablet/mobile max Δ ≤ 19 of 255) | Screenshots land at slightly different points of the hero's 5.5 s scale transition and the 320 ms clip-path transition. The original vs image-integration runs show the same kind of variance. |
| Backdrop blur behind overlays | `modal-search`, `modal-lookbook` (desktop), tablet search/lookbook modals, `atelier-finish-1` | ~1 % of pixels, max Δ 1–3 | Blur and filter rounding. Invisible. |

## 3. Implications for M3

- Compare the Next.js capture against **this folder**, not the earlier ones.
- Pixel comparisons need a noise allowance. Byte equality is not achievable between two runs of the *same* Vite app. Suggested M3 rule:
  - Structural fields in `baseline-data.json` must be **exactly equal**.
  - Image-free sections should be 0 % or text-box-only differences.
  - Hero transition and overlay-blur shots are reviewed by eye.
  - Any difference outside these patterns is investigated.
- Optional, to quantify the noise floor before M3: run `capture.mjs` a second time against the same Vite server into a scratch copy of this folder and pixel-diff the two runs.

## 4. Files

- `screenshots/{desktop,tablet,mobile}/*.png`: 83 captures (same set and names as the earlier baselines)
- `integration/{desktop,tablet,mobile}/*.png`: 99 integration shots
- `baseline-data.json`, `integration-data.json`, `comparison.json`: raw results (`comparison.json` is produced by the unmodified copied script, which compares against the original pre-image baseline `../vite-2026-11-30/`)
- `pixel-diff-vs-images-baseline.json`: per-file pixel diff vs `../vite-2026-11-30-images/`
- Total size about 55 MB. **These PNGs are not Git-ignored** (the earlier baselines are excluded through `.git/info/exclude`, which was not edited).

## 5. Integrity

- `../vite-2026-11-30/` and `../vite-2026-11-30-images/`: SHA-256 of all 275 files recorded before and after M0. **Identical.**
- Git status before M0: `?? docs/plans/nextjs-migration-audit.md`, `?? docs/plans/nextjs-migration-plan.md`.
- Git status after M0: the same plus `?? qa/visual-baseline/vite-final-2026-11-30/`.
