# VÉRON image credits and provenance

All images in this folder are original VÉRON campaign assets. None is licensed stock or a photograph of a real person.

- **Hero, collection and trench primary images** (`hero/`, `collections/`, `products/bonded-trench-coat/primary.webp`): AI-generated earlier in the project. Unchanged by the asset integration phase.
- **P01–P17** (below): AI-generated with Magic Patterns `generate_image`, then post-processed and reviewed locally. Approved on 2026-11-30.
  - Approval record: `VERON-P02-P17-QA-report.md` (§7–§8) and `APPROVED-MANIFEST.tsv`, in the image staging set. The staging set is kept outside this repository.

## P01–P17

Conversion: headless Chrome canvas WebP encoder. Native dimensions are kept, with no resizing or upscaling.
- PNG sources: quality 0.82.
- JPG sources: quality 0.85.
- P12 keeps its alpha channel, with the decoded alpha identical to the source PNG.

- "Source file" is relative to the root of the image staging set.
- "Source SHA-256" matches the approved manifest.
- "Published SHA-256" is the file in this folder.

| P | Source file (relative) | Published path | Dimensions | KiB (source → published) | Source SHA-256 | Published SHA-256 |
|---|---|---|---|---|---|---|
| P01 | `P01-cropped-studio-blazer/P01-primary-v3-composite.png` | `public/images/products/cropped-studio-blazer/primary.webp` | 896×1200 | 1075.7 → 13.3 | `33d24b828bbffb732c4b9a67b2040e496b3a67fd70dd9118d4b295c0aff57be7` | `09a661d8aabbcb72260ce66a3de63e53d3563ab200d05975e0f44aecc52eab7d` |
| P02 | `P02-cropped-studio-blazer-detail/P02-detail-v2-composite.png` | `public/images/products/cropped-studio-blazer/detail.webp` | 896×1200 | 1047.3 → 13.9 | `0bd34236e5c54ff72c77775bd4417f7cd0f6011ef4955b45f11709e08b7002d5` | `856ec1f0a70375ad627d9a87c96f1498ff253fc9e9c37d84c4b858b9af0f8327` |
| P03 | `P03-ribbed-merino-silk-knit/P03-primary-v3-composite.png` | `public/images/products/ribbed-merino-silk-knit/primary.webp` | 896×1200 | 1569.0 → 62.9 | `3babd47c8611bbf8ba298ffc634a7ba0bd3e04220ab60d750fbe8257a5f9e732` | `93bdf8f882f0134c619b5145ef48446bb27782c791f0e224a630ed62757f0874` |
| P04 | `P04-ribbed-merino-silk-knit-detail/P04-detail-v1-original.jpg` | `public/images/products/ribbed-merino-silk-knit/detail.webp` | 896×1200 | 336.0 → 237.1 | `526384f7960b30d1bbaa6ea2017364bde1dc6496d9c229e599610ae553ed5f7e` | `bb181e78e75249aef8c7f9343738cfed223513fde3a51fdfd1e0c85d4ac3af53` |
| P05 | `P05-pleated-poplin-trousers/P05-primary-v1-original.jpg` | `public/images/products/pleated-poplin-trousers/primary.webp` | 896×1200 | 37.2 → 11.3 | `7c5a2ac6bb9e06a90c7629ef736c8f308cc37853c43d4c2168c66b035d882604` | `d8f057c222d4b70bd0922278aebcb647b134a814230e3def46ba00a194cf9895` |
| P06 | `P06-pleated-poplin-trousers-detail/P06-detail-v1-original.jpg` | `public/images/products/pleated-poplin-trousers/detail.webp` | 896×1200 | 41.5 → 13.5 | `ff5f5366fd7aff86cf8cd6ad716c6145bfdfe36f8deec03384db99f87f617a01` | `6a3dc3be8f64b6ca1a12ae1ceb360dff9484edc7759bebeeb28b39df38cb195e` |
| P07 | `P07-draped-silk-poplin-dress/P07-primary-v4-retouched.png` | `public/images/products/draped-silk-atelier-dress/primary.webp` | 896×1200 | 1172.3 → 10.8 | `d04243ce06e2d7955bd84436b00999c8391c3ca94459f14b55a8fae69309296d` | `f53619e0aeb56b8040434624833523f744a56f422641e242ebcacd42da0b5aca` |
| P08 | `P08-draped-silk-poplin-dress-detail/P08-detail-v1-original.jpg` | `public/images/products/draped-silk-atelier-dress/detail.webp` | 896×1200 | 99.7 → 52.8 | `dc1718cb15bb2ef07f226ef291edb79708484009cf2101b75e3694ab75677dd1` | `adf9e51551255d24f7dba100f28d078e9e24ed50abc334fbcdc92b34e59fa01f` |
| P09 | `P09-modular-utility-blouson/P09-primary-v2-composite.png` | `public/images/products/modular-utility-blouson/primary.webp` | 896×1200 | 1088.9 → 18.7 | `67c7e0e24d0bffafa6005ceff569e675cf2ab6dc7f7dbbb5f78c66de46c4d1ec` | `c2e72d0d639a18c5f4eaeb1543e671e09aad714b1f20e4174fa35ce127584d37` |
| P10 | `P10-modular-utility-blouson-detail/P10-detail-v1-original.jpg` | `public/images/products/modular-utility-blouson/detail.webp` | 896×1200 | 100.9 → 51.6 | `e6a6cc5e96d0726c48e83ae136b12794db0def68c440b1a0aab1f08e14e45e63` | `a0eed22ac21326538e3660d7d59ccffb63cb682eb91635ed9bea4a35da3dbdd5` |
| P11 | `P11-brand-story-atelier/P11-brand-story-v3-crop-4x3.png` | `public/images/brand/brand-story-atelier.webp` | 1131×848 | 1055.2 → 46.4 | `20cdca4704baecebe6345d792d3b1d386a3099f9f45a9a41d0b1904bd30fbf65` | `2940d0758c780857d63c745d5ef71725c420e3cc42092ed1e85f79da11ce5326` |
| P12 | `P12-atelier-fabric-sculpture/P12-sculpture-v2-alpha.png` | `public/images/atelier/fabric-sculpture.webp` | 1024×1024 (alpha) | 606.2 → 82.6 | `548e953a275add1f321967748df6d6ecbb0d10ee83ce426b6f5e8c52d70af4fd` | `75f93f9e5396cd22d513fd8915a1a19eb8cdf19c58a419c1a895e6f0f1687083` |
| P13 | `P13-lookbook-look-01-paris-arcade/P13-look01-v1-original.jpg` | `public/images/lookbook/look-01-paris-arcade.webp` | 1024×1024 | 127.9 → 78.3 | `cbef5879173403fa95399ca2ab545e43b0e7156c0bfe59d4cc53f224bcde33c9` | `c127c801d11f6f3d37d79693a98f2a5e0aec3d6c6b16c67dac3635956e977c2f` |
| P14 | `P14-lookbook-look-02-milan-workshop/P14-look02-v2-original.jpg` | `public/images/lookbook/look-02-milan-workshop.webp` | 1024×1024 | 169.0 → 121.7 | `b41bd2d2b5ab437f3a3f15da78342043eaa3b6d36c2b7559ec5068710301e726` | `acb0216a23366c9d54604ef49c1f8fb2c60271355dac6bc6b263d3e3872a2a9f` |
| P15 | `P15-lookbook-look-03-seoul-showroom/P15-look03-v1-original.jpg` | `public/images/lookbook/look-03-seoul-showroom.webp` | 1024×1024 | 68.2 → 28.6 | `f211f8bb5d17c2ef0595387c29a99d9eb8f3b1313557b013f62a138af3ab3196` | `6f9917815b598533516baccb3870005f6140653ed3ae567142c6fc72f781c6c2` |
| P16 | `P16-lookbook-look-04-paris-atelier/P16-look04-v1-original.jpg` | `public/images/lookbook/look-04-paris-atelier.webp` | 1024×1024 | 63.3 → 26.5 | `b9d5a8e6c5b63e09b60e3bca1cfa6fec2129e64d0897b168326a71d8331bd76f` | `94f64eab63c92d98f6936f78fe71575dcafa095474f35189437227ae2614ca9b` |
| P17 | `P17-bonded-trench-coat-detail-optional/P17-detail-v1-original.jpg` | `public/images/products/bonded-trench-coat/detail.webp` | 896×1200 | 68.7 → 29.2 | `ee0a92627a3154012448f7dca7c3af00a28c7be177d15a733a9922e20c54a5ca` | `357f243c2d6b4baf9ac383c1d917d22b4324c6e80d40ce8537bd1f73fabc8839` |
