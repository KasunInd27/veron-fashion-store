# VÉRON — Image Generation Prompts (16 + 1 optional)

**Status:** Prompts prepared. Only the **sample (P01)** may be generated before visual approval.
**Source decision:** AI-generated (approved 2026-11-30).
**Spec:** `docs/plans/image-replacement-plan.md`. Item numbers below match that plan.
**Visual references:** the 7 approved local images in `public/images/` (read-only).

## Workflow rules
1. **One image per generation call.** No batches, collages, grids, contact sheets or multi-view sheets.
2. Generate at the largest size the tool supports for the target ratio. Final resizing and WebP encoding happen locally afterwards (headless Chrome canvas, no new dependencies) to the plan's target size. **Visual quality takes priority over the file-size budget.**
3. Each output goes to the staging folder **outside the repo** first. Nothing goes into `public/` or `src/` until all images are approved.
4. Reference images: product packshots use `bonded-trench-coat/primary.webp` as the style reference; editorial images use the hero and collection images. Only the generator chosen by you receives these references.
5. Every result is checked against its acceptance checklist before it is shown for approval.

## Shared blocks

**[PACKSHOT STYLE]** is pasted into P01–P10 and P17:
> Premium luxury fashion e-commerce packshot, photorealistic studio photograph. A single garment shown alone, naturally shaped as if worn by an invisible form (ghost mannequin effect): realistic volume at shoulders, chest and hips; interior neckline/back visible where applicable; NO mannequin, NO model, NO body parts, NO hands, NO hanger, NO props, NO accessories, NO text, NO logos other than a tiny tonal VÉRON neck label if natural. Front-facing, perfectly centred, garment occupies about 72% of the frame height with about 8% clear space above the top edge and clear space below the hem. Seamless warm sand paper backdrop with a gentle vertical gradient: slightly deeper sand at the top (#EADCCE), #EDE3D7 at centre, lighter warm sand at the bottom (#F2E8DE); no visible floor line or horizon. Soft, diffuse key light from upper left, large softbox fill, faint soft contact shadow beneath the garment, no hard shadows. Neutral, accurate white balance; true-to-swatch colour; fine fabric texture visible; crisp focus throughout; high-end minimal Parisian fashion house aesthetic. Keep the top-left and top-right corners plain backdrop. Portrait 3:4.

**[EDITORIAL STYLE]** is pasted into P11, P13–P16 and partly P08:
> Photorealistic luxury fashion editorial photograph, natural warm afternoon sunlight with soft long shadows, pale limestone / travertine / plaster architecture, restrained palette of ivory, warm sand, charcoal-black and burnished terracotta, slightly desaturated warm-neutral grade with gently lifted blacks, no teal-orange grading, shallow but not extreme depth of field, shot on a medium-format camera, quiet and premium. No text, no third-party logos or signage, no recognisable real landmarks or real people.

**Negative prompt** (for every packshot, where the tool supports one):
> mannequin, dress form, human, model, skin, hands, face, hanger, clothes rail, props, accessories, jewellery, shoes, bag, text, watermark, collage, grid, multiple views, duplicate garment, flat lay, wrinkled backdrop, cool blue cast, harsh shadow, extra pockets, extra buttons, extra zips, belts unless specified, prints, patterns, embroidery

---

## P01 — Cropped Studio Blazer · primary · **SAMPLE**
Ratio 3:4 · Target 1086×1448 (min 900×1200) · → `products/cropped-studio-blazer/primary.webp`
> [PACKSHOT STYLE] Garment: a box-cut CROPPED single-breasted studio blazer in deep charcoal (#252525) super 130s virgin wool with a fine matte twill surface. Hem ends at the high hip (cropped, noticeably shorter than a standard blazer), straight boxy body, softly structured floating shoulder with no heavy padding, notch lapels of moderate width, two-button front fastened, plain flat front with no flap pockets (clean welt chest pocket only), long straight sleeves ending at the wrist with plain cuffs. Shown buttoned, front view. Keep shadow detail in the charcoal so lapel roll, seams and button stance are clearly readable against the light sand backdrop; no crushed blacks. No neck label, no branding, no logos, no lettering, and absolutely no visible text anywhere on the garment.
*(Approved addition, 2026-11-30: this overrides the shared block's "tiny tonal VÉRON neck label" allowance for P01.)*
**Accept if:** cropped length is obvious; 2 buttons; notch lapels; no flap pockets; charcoal reads as #252525 (not navy or brown); no mannequin, neck form or hanger visible; backdrop within ±3 RGB of the trench file.

## P02 — Cropped Studio Blazer · detail (hover / "Detail" tab)
3:4 · 1086×1448 → `products/cropped-studio-blazer/detail.webp`
> [PACKSHOT STYLE] The same deep charcoal cropped studio blazer as before (box-cut, high-hip length, two-button, notch lapels, welt chest pocket), now UNBUTTONED and turned three-quarters to the left, front panels falling open to reveal the unlined interior: clean French-finished seams and a single vertical internal storm-welt pocket on the inner left panel. Same backdrop, light and framing scale as the primary packshot so the two crossfade smoothly.
**Accept if:** it is visibly the same garment as P01; the interior seams and inner welt pocket are visible; no lining fabric pattern.

## P03 — Ribbed Merino-Silk Knit · primary
3:4 · 1086×1448 → `products/ribbed-merino-silk-knit/primary.webp`
> [PACKSHOT STYLE] Garment: a sculpted crew-neck sweater in burnished terracotta (#9E472A) knitted from extrafine merino and mulberry silk, with a DIAGONAL rib structure running across the whole body and sleeves, subtle silk lustre on the ribs, relaxed straight fit ending at the hip, ribbed crew neckline, long sleeves with ribbed cuffs falling relaxed at the sides. Front view. Seamless 3D-knit look: no side seams visible.
**Accept if:** the rib is clearly diagonal (not vertical or cable); the colour matches the terracotta swatch (not orange, not brick red); sheen is subtle.

## P04 — Ribbed Merino-Silk Knit · detail
3:4 · 1086×1448 → `products/ribbed-merino-silk-knit/detail.webp`
> [PACKSHOT STYLE adapted to close-up] Macro close-up of the same burnished terracotta (#9E472A) diagonal-rib merino-silk sweater at the shoulder and ribbed crew neckline, filling about 90% of the frame, raking soft side light from the left revealing the diagonal rib relief and the silk lustre on each rib; a small band of the same warm sand backdrop visible at the top edge. No body, no mannequin.
**Accept if:** the diagonal rib reads clearly; the colour is identical to P03; the backdrop sliver matches.

## P05 — Pleated Poplin Trousers · primary
3:4 · 1086×1448 → `products/pleated-poplin-trousers/primary.webp`
> [PACKSHOT STYLE] Garment: full-length wide-leg trousers in warm ivory (#F7F5F0) crisp high-twist organic cotton poplin with a faint matte sheen, DEEP DOUBLE FORWARD PLEATS at each side of the front, high clean waistband with concealed closure and no belt loops, slanted side pockets, sharp centre creases, generous straight wide legs falling to a clean hem. Front view, standing naturally as if on an invisible form. Because ivory sits on sand, use a slightly stronger soft contact shadow and gentle edge definition so the garment separates from the backdrop.
**Accept if:** 2 pleats per side; wide leg; no belt loops, belt or drawcord; ivory slightly lighter than the backdrop and clearly separated from it.

## P06 — Pleated Poplin Trousers · detail
3:4 · 1086×1448 → `products/pleated-poplin-trousers/detail.webp`
> [PACKSHOT STYLE] The same warm ivory wide-leg double-pleated poplin trousers seen in side / three-quarter view, cropped from waistband to just below the knee, showing the double pleats breaking into the wide leg and a small concealed internal waist-cinch tab at the side seam. Same backdrop and light as the primary.
**Accept if:** it matches P05; pleats are visible; any cinch detail is subtle and tonal.

## P07 — Draped Silk Poplin Dress · primary
3:4 · 1086×1448 → `products/draped-silk-atelier-dress/primary.webp`
> [PACKSHOT STYLE] Garment: an asymmetrical bias-cut full-length dress in warm ivory heavyweight habotai silk poplin, with a single burnished terracotta (#9E472A) bias-cut panel cascading in a soft drape from one shoulder diagonally across the body to the opposite hip; one-shoulder-leaning asymmetric neckline; fluid column skirt to the ankle; no other trims. Shown on an invisible form; the full hem stays inside the frame (garment may use about 80% of the frame height).
**Accept if:** asymmetric drape; ivory plus one terracotta panel only; the hem is not cropped.

## P08 — Draped Silk Poplin Dress · detail (editorial exception)
3:4 · 1086×1448 → `products/draped-silk-atelier-dress/detail.webp`
> [EDITORIAL STYLE] Close three-quarter crop of the same ivory-and-terracotta asymmetrical draped silk poplin dress worn by the dark-haired female model from the campaign, captured mid-step so the bias-cut skirt and terracotta drape swing in motion, against a sunlit pale limestone wall. Bright warm background (#E8DCCD–#F2E8DE range). Framing from shoulder to mid-calf, face cropped at the jaw or turned away. 3:4 portrait.
**Accept if:** the dress matches P07; the background is light and warm (the crossfade is soft); no strong face likeness.

## P09 — Modular Utility Blouson · primary
3:4 · 1086×1448 → `products/modular-utility-blouson/primary.webp`
> [PACKSHOT STYLE] Garment: a technical blouson in deep charcoal (#252525) bonded nylon with a soft matte sheen. RAGLAN sleeves with articulated elbow seams, a ribbed collarless stand neck, centre-front zip with a matte anodised gunmetal pull, two GUSSETED bellows chest pockets with flat flaps and hidden snap closures, a ribbed hem band and ribbed cuffs, slightly cropped boxy length at the hip. Front view, zipped. Keep charcoal shadow detail readable.
**Accept if:** raglan seams; 2 gusseted chest pockets; matte gunmetal hardware (not shiny silver); no hood, no extra pockets, no logos.

## P10 — Modular Utility Blouson · detail
3:4 · 1086×1448 → `products/modular-utility-blouson/detail.webp`
> [PACKSHOT STYLE adapted to close-up] Close-up of the same charcoal bonded-nylon blouson showing one gusseted bellows chest pocket (with its expansion gusset visible), the raglan sleeve seam meeting the collar, and the matte anodised gunmetal zip pull, soft raking light revealing the bonded nylon surface, filling about 85% of the frame, with a sliver of warm sand backdrop at one edge.
**Accept if:** it matches P09; the hardware is matte. *(Requires the new `altDetail` text noted in the plan §4.)*

## P11 — Brand Story · Paris atelier
4:3 · Target 2000×1500 (min 1600×1200) → `brand/brand-story-atelier.webp`
> [EDITORIAL STYLE] Inside a sunlit Paris couture atelier with tall windows and warm plaster and limestone walls, a designer (seen in profile or from behind, face not prominent) drapes heavy raw-ivory silk over a sculptural dress form; a pale wood pattern table with chalk, paper patterns and shears in soft focus behind. The designer and dress form are in the LEFT TWO-THIRDS of the frame; the bottom-right quarter is calm low-detail wall and floor. Warm window light raking across the scene. Landscape 4:3. *(This is an atelier scene; the dress form is intended here.)*
**Accept if:** the subject is left of centre; the bottom-right is clear for the overlay card; the tone is warm (≈ #D9CBB9–#EDE3D7).

## P12 — 3D Atelier · floating fabric sculpture
1:1 · Target 1440×1440 (min 1200×1200) · **transparent background** → `atelier/fabric-sculpture.webp`
> Photorealistic studio render of an abstract floating fabric sculpture: flowing folds of iridescent warm-ivory silk satin twisting into a sculptural loop, interwoven with two narrow ribbons of brushed bronze metallic fabric, suspended in mid-air with no visible support. Centred, filling about 70% of the canvas, at least 12% empty margin on every side. Soft diffuse studio lighting, mid-tone exposure with highlights kept below pure white and no pure black. Isolated on a perfectly flat, uniform plain background (#F9F3EA) for clean background removal. No text, no people, no garment shapes, no shadows touching the edges. Square 1:1.
**Post-processing:** remove the background to alpha (the generator's or Canva's remove-background, if that route is chosen), keep a very soft low-opacity float shadow, then export WebP with alpha.
**Accept if:** the edges are clean on #F9F3EA with no halo; **verified in-page under all three finishes (Silk Pearl, Brushed Bronze, Mesh Study) with no visible square**; highlights are not clipped after `brightness(1.03)`.

## P13 — Lookbook look-1 · Paris, 3e Arrondissement
1:1 · Target 1200×1200 (min 1000×1000) → `lookbook/look-01-paris-arcade.webp`
> [EDITORIAL STYLE] The dark-haired female model from the campaign walking beneath a generic stone-and-brick arcade in warm afternoon light, wearing the Soft Sand bonded trench coat (double-breasted, belted, storm flap, as in the product packshot) worn open over raw ivory poplin layers and ivory wide trousers. Candid social-media feel. Face and coat in the upper two-thirds; the bottom third is calm pavement, kept for the caption overlay. Square 1:1.
**Accept if:** the trench matches `bonded-trench-coat/primary.webp` in colour and design; the lower third is calm.

## P14 — Lookbook look-2 · Milan Textile Workshop
1:1 · 1200×1200 → `lookbook/look-02-milan-workshop.webp`
> [EDITORIAL STYLE] Still-life close-up on a pale travertine workbench in a textile workshop: the folded sleeve of the burnished terracotta (#9E472A) diagonal-rib merino-silk sweater beside a hand-saddle-stitched vegetable-tanned tan leather bag, visible white saddle stitching, natural window light from the side. No people, no hands. Key detail in the upper two-thirds. Square 1:1.
**Accept if:** the knit matches P03 (diagonal rib and colour); no hands.

## P15 — Lookbook look-3 · Seoul, Yongsan-gu
1:1 · 1200×1200 → `lookbook/look-03-seoul-showroom.webp`
> [EDITORIAL STYLE] Interior of a minimal luxury flagship showroom: ivory plaster walls, honed limestone plinths, a single brushed-steel clothing rail suspended from the ceiling by thin cables; the deep charcoal cropped studio blazer (as in its packshot) hangs alone on the rail as the focal point, with a few ivory and sand garments far to one side. Soft daylight, calm and mostly empty. No people, no signage. Key subject in the upper two-thirds. Square 1:1.
**Accept if:** the blazer matches P01 (cropped, charcoal); a hanger is acceptable here (scene, not packshot).

## P16 — Lookbook look-4 · Paris Atelier
1:1 · 1200×1200 → `lookbook/look-04-paris-atelier.webp`
> [EDITORIAL STYLE] Edition 04 silhouette study in a white-plaster Paris studio under a skylight: the dark-haired male or female model from the campaign stands in a soft overhead beam of afternoon light, full or three-quarter figure, wearing the warm ivory wide-leg double-pleated poplin trousers (clearly visible, as in their packshot) with a sculpted raw-ivory poplin top. Face in the upper third; the trousers' pleats remain visible above the bottom caption zone. Square 1:1.
**Accept if:** the trousers are clearly visible and match P05. *(Requires the new look-4 alt text noted in the plan §4.)*

## P17 — Bonded Trench Coat · detail *(optional, outside the 16)*
3:4 · 1086×1448 → `products/bonded-trench-coat/detail.webp`
> [PACKSHOT STYLE] Back view of the same Soft Sand double-breasted bonded technical wool trench coat as the reference packshot: storm flap across the upper back, back vent, belt tied at the back, epaulettes. Identical colour, backdrop and light to the reference.
**Accept if:** it matches `primary.webp` exactly in colour and design.
