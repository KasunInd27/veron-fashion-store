export interface HeroSlide {
  id: number;
  index: string;
  tabLabel: string;
  meta: string;
  title: string;
  desc: string;
  primaryText: string;
  primaryHref: string;
  secondaryText: string;
  secondaryHref: string;
  ringLabel: string;
  image: string;
  alt: string;
}

export interface ColorSwatch {
  name: string;
  className: string;
  hex: string;
}

export type ProductCategory = 'All' | 'Women' | 'Men' | 'New Arrivals';
export type CapsuleSlug = 'monolith' | 'silk-knit' | 'street-tailoring' | 'edition-04';

export interface ProductItem {
  id: string;
  name: string;
  material: string;
  defaultColorLabel: string;
  priceUsd: number;
  badge?: 'New Arrival' | 'Best Seller' | 'Limited Run';
  category: ('Women' | 'Men' | 'New Arrivals')[];
  capsule: CapsuleSlug;
  image: string;
  altImage: string;
  alt: string;
  altDetail: string;
  swatches: ColorSwatch[];
  sizes: string[];
  description: string;
  provenance: string;
  featured?: boolean;
}

export interface MaterialFinishSpec {
  name: 'Silk Pearl' | 'Brushed Bronze' | 'Mesh Study';
  drapeIndex: string;
  tensileRating: string;
  weaveNote: string;
  filterClass: string;
  showMeshOverlay: boolean;
  tintOverlayClass: string;
}

export interface SocialLook {
  id: string;
  handle: string;
  caption: string;
  location: string;
  image: string;
  alt: string;
  featuredProductId: string;
}

export type CurrencyCode = 'USD' | 'EUR' | 'KRW';

export const CURRENCY_CONFIG: Record<
  CurrencyCode,
  { label: string; symbol: string; rate: number }
> = {
  USD: { label: 'United States (USD $)', symbol: '$', rate: 1 },
  EUR: { label: 'France / EU (EUR €)', symbol: '€', rate: 0.92 },
  KRW: { label: 'South Korea (KRW ₩)', symbol: '₩', rate: 1380 },
};

export function formatPrice(priceUsd: number, currency: CurrencyCode): string {
  const cfg = CURRENCY_CONFIG[currency];
  const converted = Math.round(priceUsd * cfg.rate);
  if (currency === 'KRW') {
    return `${cfg.symbol}${converted.toLocaleString('en-US')}`;
  }
  return `${cfg.symbol}${converted.toLocaleString('en-US')}`;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 0,
    index: '01 / 03',
    tabLabel: 'Architectural Form',
    meta: 'VÉRON FW26 · Architectural Form',
    title: 'Sculpted Motion, Architectural Form.',
    desc: 'Light-reactive technical wool, fluid silk poplin, and modular outerwear engineered for contemporary movement.',
    primaryText: 'Explore Collection',
    primaryHref: '#collections',
    secondaryText: 'Shop Now',
    secondaryHref: '#featured',
    ringLabel: '3D Atelier · Edition 04',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAMWoz8FRKk7mF9AoXD5yp0xBYwh6AqvzKn-WIljTP3CPVsc1epaX_vqF1au2iSo8pHTAC88MowqHNPreSORgrBkafSUTTd-HOkODGEn9UI66ZdO84KRV9N-Yv8ZhvCtnTrLh4B2o-hB4JJHU9cC28fBnd8QejuLje3rcSr_Fn2UYtx0SFoN8qQWGi9WzxWD8ytvVlVzjGPgEiNNrLVYauC4MREUutsJomWVcgp2_xg6F9aqWROClLVpYrGkw',
    alt: 'Slide 01 Architectural Form: male and female models in structured sand technical trench coats inside a sunlit limestone studio',
  },
  {
    id: 1,
    index: '02 / 03',
    tabLabel: 'Street Culture',
    meta: 'VÉRON FW26 · Modern Street Culture',
    title: 'Urban Utility, Tailored Precision.',
    desc: 'Cropped technical blousons, wide-leg pleated poplin, and layered merino-silk knits styled for sunlit city movement.',
    primaryText: 'Explore Streetwear',
    primaryHref: '#collections',
    secondaryText: 'Shop Capsule',
    secondaryHref: '#featured',
    ringLabel: '3D Knit · Capsule 02',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDkEnuLUt4C35mCcm5AaMJe-DPPX2gQlifiqHI2XWdKL3FEzwoDSMQUCNk26e99-SVXKwUCep-vNlCXXBIJ-A9kmf8YO9HIYdzYMBQVOGgeE3ULe0PRnj9NzOfgCXvgw3zqwlqSvt6qpz4NPNoRpO4HmB2uozaP_qsp-89LmucYuzMtSQJxazK90QpNDYDvxqX_Wl4QZwfzcAP1zLCrELTJf4shTYI6lWjdJohshQ8JbHZ1dKmigw',
    alt: 'Slide 02 Modern Street Culture: male and female models in cropped technical blousons and wide-leg utility trousers in a travertine courtyard',
  },
  {
    id: 2,
    index: '03 / 03',
    tabLabel: 'Edition 04',
    meta: 'EDITION 04 · New Season',
    title: 'Fluid Silhouettes, Sunlit Luxury.',
    desc: 'Weightless raw silk, structured sand tailoring, and bronze-terracotta accents crafted in Paris and Seoul.',
    primaryText: 'View Edition 04',
    primaryHref: '#featured',
    secondaryText: '3D Atelier',
    secondaryHref: '#immersive-3d',
    ringLabel: '3D Drape · New Season',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrChpgfbFR0NI0BtjdCY8t4iEb9K_wn5wgqY_SGyxF3zdJlz3tTdQ8Oi3ffqO96irDM3ZpHzl4bbLlLfsxuVtQN229Zz0zgkaPDExB6aAjDKK9v1fFK8Gz2fPazd2PhVP9d-lw4cU_m26zDSSqeTbqkfSrEczvKk9K4gd0Da82QeSoSVwlnMfm0RrDEz1EIDgTs0u4_PeT2TBYbCNdkKDn5BG2seFKhV0PK-eaIszc7GIq8_x3E3zA',
    alt: 'Slide 03 Edition 04: models in dynamic editorial poses wearing sculpted ivory silk outerwear and wool tailoring',
  },
];

export const COLLECTION_IMAGES = {
  women:
    'https://lh3.googleusercontent.com/aida/ALJJyrCIFjZA-L2LW98r0Lfqamyw35mgiJhm18MmqQTsuCschqgF95vDarR_IhtKMnrdbHZLntC8uuQ18pvyQAksTgkHQR2nXQ17CoNxotdSw7kv4gBggMVAQLCGyjaGLUf1EUIGTAcF1zMZJ7YagZtRClcvgV834-xh1OIb9Ix5zDoGjDXxw6oOj3fJJ5gANNoGUEt1ILZc8C1sFCpxqqo1RVmBwxhJMM5WggVX1Y-qE-cTcsm4lVljjay3do0',
  men:
    'https://lh3.googleusercontent.com/aida/ALJJyrCWDrTtYJHDOmp4rzPEcesRj2FgzcbmwRfrsXJUSazxhY1Gr7OYuk9Bi6bX6QE0Jd9Y_rvd1b1nlZbUqBy4DJmLcOZTzMQi8HhwbNehxYwVNRgxwdjZ1bGMfHxEMfVUwHPlLcCKeV5gu_L-YTx0T6pO5VgrTJBsi7lIb-sHuIaPqzRiz7_KAnjg6qzyAzsGhsmOweQ9qezxKPllTXhBNTQUTdq9WRv_Vy3YfhhpWDMrGy5-mD8x58qz',
  newArrivals:
    'https://lh3.googleusercontent.com/aida/ALJJyrAU74bJ6EtaE1eD40FMrtUDed4sMPtcClCs5Fmi_5TfSKbqvwl3ucjWctlwxiUuLgxqYg2D7pUYIfmE0QbhxGJvWkP7PAFzK8rGVQRh4ahS0gllIqagEFFFe4g4wUBaE691z9xgh24OoNJVuvd7q-WHVkbDncKv1yfcGHXQVYM3OH29wxHi8pghOd_Z1yOMKiCKH669ouMgI1mLOiFJdr2ecmCnFrwfBmAzvwZPf7fh5WQh6FFo6e7lDsouRaI1bSTO',
  brandStory:
    'https://lh3.googleusercontent.com/aida/ALJJyrDH6KXwuwoktI7WmSYVocqvS1fetC67j6Vnr0yuC1BHsNMxykeXu5WtDWFusJorNLNOxpe2cDfxBxYKIdxB7l8_0l7bcqclypycEf0nMuW2pJONTEk6hcpFIUPXIz8TeuA1uPqNGX5xVTzYtiBj04y8LB0FevrooFIvSZpcmuqZn1bIZw-_nTm6445qq0EGk4dehqUBCQ5JvHTRnHiNinsJl5UaFzOf5WMNuMKEBJZEbs6X8A',
  sculpture3d:
    'https://lh3.googleusercontent.com/aida/ALJJyrC1WWcyOcG1p6UhQNaPE1uFTeiLAOVkOw0IlOObwhS0eu1h3hf1j7jSPuldJK5L0OiYDPOkS_KfR-pkuvMRAgBhaB9rYqJx_Stt5Dh-DTS29EsAKQlqwKUkRxjwiVzvjoN5XhUilIGUqTNPc2RJzXmIl_-eocDs2qd-VUfr7gClAkEOsDaOn5YPVJDlldJaKMciPPL1ANbe8GXtvkRAX9sy4bybp-atv-yCVhOtGD6crEr7fJPC',
};

export const PRODUCTS: ProductItem[] = [
  {
    id: 'bonded-trench-coat',
    name: 'Bonded Trench Coat',
    material: 'Technical Wool',
    defaultColorLabel: 'Sand',
    priceUsd: 680,
    badge: 'New Arrival',
    category: ['Women', 'Men', 'New Arrivals'],
    capsule: 'monolith',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDN06oTrwwH3HHTjqI83CfkCuk4FsqnRMFiVIRpYnh2l7Bu2xGaaBznrlkUoc3m8b1QHExz-QBM58ATutfJcSEH9ZJ_Y4O4oAcmpr_zZ1qoRgzQqxtM7vQZ3IdbPty1bjhKQ1cKYvmDuSdziLswUSeAAN02nQgM_PUiXpGwuQeORxEoO5HlLvgB9Yb7OoRSaa3Vs3e84fybXwLioL_gwzF5d9ptAVjOtN2UsAyy6sWHjQKuUnyWCqoO',
    altImage:
      'https://lh3.googleusercontent.com/aida/ALJJyrCX-Pxi6BIm6bGS6OhdmymXIotk5iE63sORr2yzTkbEfbLm15lGnXhnmZt7msnP8MzI2ow-qIl5Br2K2jO409AeNcJd7FufFgz5OAzutxP9VMJ6LAkmDivAgS3pj_v15nuH8aOG1NiZ4sO-mISbz8Sf-YGBs-1rcxpI4CRrZ50Tq0uTXi4QiaoJAn-oR866yEySTN54M79xS79pwqg-vclt8f4ezZol62jZVyHMyewFwhctb39_MLKlM6kG',
    alt: 'Bonded Technical Trench Coat in Soft Sand',
    altDetail: 'Bonded Technical Trench Coat back and storm flap detail',
    swatches: [
      { name: 'Soft Sand', className: 'bg-soft-sand', hex: '#E8E2D9' },
      { name: 'Deep Charcoal', className: 'bg-deep-charcoal', hex: '#252525' },
      { name: 'Burnished Terracotta', className: 'bg-accent', hex: '#9E472A' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    description:
      'Architectural storm-flap trench constructed from three-layer weather-sealed Italian wool with concealed magnetic cuff tabs and laser-cut vent seams.',
    provenance: 'Woven in Biella, Italy · Tailored in Paris',
    featured: true,
  },
  {
    id: 'cropped-studio-blazer',
    name: 'Cropped Studio Blazer',
    material: 'Virgin Wool',
    defaultColorLabel: 'Charcoal',
    priceUsd: 540,
    badge: 'Best Seller',
    category: ['Men', 'Women'],
    capsule: 'street-tailoring',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDaBwKuBuekSkLX5Of1uD7vlJaAIo1mhYLRLLq6XoopPf3oVvWrK9p0N7KP84wKyHej4-yCVI8mxQQPGXNbYsmQfmXfMMe1eFynkJtwJi-iYEA33NPmqhHO0aUFa85OD4LVcnxo0H1EMwYOLS4W2VDYx7ueoaYVt4Ms1LjVA1bGjtMgCMMjiw3cHtPq4pTzVeBWRSnENNz_PmmTvautljHq9-jz--S0-j2VAO_3A-EACoAc_ChhX4zy',
    altImage:
      'https://lh3.googleusercontent.com/aida/ALJJyrDW5GQBLh_AQw-akGgdk6dg-p4QSYGkKJbAOV_Cs3jhljihzySc7k_4fhJ6UnX3qoFlo73Y7yLAHW6XtXf6-fHmsTROvx7NMofxhuu9WU_46piFJXmsANJ70VGFiqsZ5rBbdA4FCTw4eAFKf3Bf918AFaTNtf_PWEIsSq8seyzZHuUoo7u-xJPZg1pkn7UPGszaNPP_qfdn3ErQSIm6USieb0Yms6Eu7c-ZMpHBhEaDjYN61Sn3Ogl6OvoJVw',
    alt: 'Cropped Architectural Blazer in Deep Charcoal',
    altDetail: 'Cropped Architectural Blazer open styling detail',
    swatches: [
      { name: 'Deep Charcoal', className: 'bg-deep-charcoal', hex: '#252525' },
      { name: 'Warm Ivory', className: 'bg-warm-ivory border border-light-outline-variant', hex: '#F7F5F0' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    description:
      'Box-cut cropped studio jacket featuring floating shoulder canvas, unlined French seams, and an internal storm-welt pocket system.',
    provenance: '100% Super 130s Virgin Wool · Paris Atelier',
    featured: true,
  },
  {
    id: 'ribbed-merino-silk-knit',
    name: 'Ribbed Merino-Silk Knit',
    material: 'Italian Yarn',
    defaultColorLabel: 'Terracotta',
    priceUsd: 390,
    badge: 'New Arrival',
    category: ['Women', 'New Arrivals'],
    capsule: 'silk-knit',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDt_AULHCfAPxQBlVVMCJObe6gNVVcMzn-N3ArggmcosuThI91vlxs9Y3SdsCNz3Swv5WMmTQxZQ5gjyw0m04giNoRf6pwSfror464yZNZN8v-FFPwbwpwSXdvCkqorGw2W-c4E_LOzO7uAJE7bFHU9fs1CGTCvT7RkUvOqY3eH_SNnPI-1zi_DSA5fcXIKG4zJjOa4fDzujyrMxOe6_jTuwRxaeegavUC0PM_ESy08pqfdKmE',
    altImage:
      'https://lh3.googleusercontent.com/aida/ALJJyrBzTkxcDw5NhuC9FazaJ15WW05DZUihpdUlH_mtxlhPZZfVJretGP8s-yZYhHDvov7ybVfrIFdyLNvCsYsY0PmwbeNeT_9Wt-ItWQbCJjeePXCkH2wSdnA5ycHieTc0Ec0DdB_e4q89x_ikYkBDs2ql56mjuv9dvPF9H011OGfU-SlyTWSrpxPkGjTxZXnncNdlcDufuVl0S_nUo3Myp0F5yFAp-066TZrVFdnzKU9hOnRPpQ93hCYcwV8',
    alt: 'Sculpted Ribbed Merino-Silk Knit in Burnished Terracotta',
    altDetail: 'Sculpted Ribbed Merino-Silk Knit diagonal rib texture close-up',
    swatches: [
      { name: 'Burnished Terracotta', className: 'bg-accent', hex: '#9E472A' },
      { name: 'Soft Sand', className: 'bg-soft-sand', hex: '#E8E2D9' },
      { name: 'Deep Charcoal', className: 'bg-deep-charcoal', hex: '#252525' },
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    description:
      'Zero-waste 3D-knitted diagonal rib sweater spun from extrafine merino wool and mulberry silk for luminous drape and breathable warmth.',
    provenance: '70% Extrafine Merino, 30% Mulberry Silk · Milan Knit Lab',
    featured: true,
  },
  {
    id: 'pleated-poplin-trousers',
    name: 'Pleated Poplin Trousers',
    material: 'Organic Cotton',
    defaultColorLabel: 'Ivory',
    priceUsd: 420,
    badge: 'Best Seller',
    category: ['Women', 'Men'],
    capsule: 'street-tailoring',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDbx-IemS-AufTnPOIlyHidkGfzRVIp4pYBjcSWmIWYO07Pg6nYYp_vSUhuCkE8ZP0KwyBFrjUIGYo74ly8d2TFHS1JsmX3Sco-KwtxXjj-5btr-cTt-rnZdJlSv7bEigoG73_Z6EpLMelLVnDnQEn4o1okt302oz8Qbok_mGWfHvrR0ch0PhIwW2-Pon0xIS0Je5bwX3jjNz0tlN9hcckRMhgEbmAdg-CNDGS4RG2q9nDRAgh2VKN_eRo',
    altImage:
      'https://lh3.googleusercontent.com/aida/ALJJyrAlmxdN4lynQAuHISv2eEIoJM-Mi0rbtsKRDJMRlOKPuOeJTSfzD19stoJjAUq_TRwJzWLmogvfiypOEx8twF0Ceg_bchevvfshBl4aK25SNV6ab5cpBmuQcmCL0-59vm-3UeWf0RgoL7vykiALCt22mXgCNjCCSRSHBan8CidLTuM4eSMT_oHUMWc1geRCzQOQ5AU3jkcyzW7WZUKwJ3CLjwmLhZFxGQYq_Hlp8uzhonZfVZNh3vd_zkzZrmWh',
    alt: 'Wide-Leg Pleated Technical Poplin Trousers in Warm Ivory',
    altDetail: 'Wide-Leg Pleated Technical Poplin Trousers side drape detail',
    swatches: [
      { name: 'Warm Ivory', className: 'bg-warm-ivory border border-light-outline-variant', hex: '#F7F5F0' },
      { name: 'Deep Charcoal', className: 'bg-deep-charcoal', hex: '#252525' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    description:
      'Deep double-pleated wide trousers cut from crisp high-twist organic cotton poplin with water-repellent finishing and hidden waist cinch.',
    provenance: '100% GOTS Organic High-Twist Poplin · Seoul Studio',
    featured: true,
  },
  {
    id: 'draped-silk-atelier-dress',
    name: 'Draped Silk Poplin Dress',
    material: 'Mulberry Silk',
    defaultColorLabel: 'Ivory',
    priceUsd: 790,
    badge: 'Limited Run',
    category: ['Women', 'New Arrivals'],
    capsule: 'edition-04',
    image: COLLECTION_IMAGES.women,
    altImage:
      'https://lh3.googleusercontent.com/aida/ALJJyrChpgfbFR0NI0BtjdCY8t4iEb9K_wn5wgqY_SGyxF3zdJlz3tTdQ8Oi3ffqO96irDM3ZpHzl4bbLlLfsxuVtQN229Zz0zgkaPDExB6aAjDKK9v1fFK8Gz2fPazd2PhVP9d-lw4cU_m26zDSSqeTbqkfSrEczvKk9K4gd0Da82QeSoSVwlnMfm0RrDEz1EIDgTs0u4_PeT2TBYbCNdkKDn5BG2seFKhV0PK-eaIszc7GIq8_x3E3zA',
    alt: 'Asymmetrical draped silk-poplin dress in warm ivory and terracotta',
    altDetail: 'Fluid drape silhouette in sunlit movement',
    swatches: [
      { name: 'Warm Ivory', className: 'bg-warm-ivory border border-light-outline-variant', hex: '#F7F5F0' },
      { name: 'Burnished Terracotta', className: 'bg-accent', hex: '#9E472A' },
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    description:
      'Bias-cut asymmetrical silk-poplin dress engineered on 3D draping forms to cascade effortlessly with natural body movement.',
    provenance: 'Heavyweight Habotai Silk · Paris Couture Workroom',
    featured: false,
  },
  {
    id: 'modular-utility-blouson',
    name: 'Modular Utility Blouson',
    material: 'Bonded Nylon',
    defaultColorLabel: 'Charcoal',
    priceUsd: 610,
    badge: 'New Arrival',
    category: ['Men', 'New Arrivals'],
    capsule: 'monolith',
    image: COLLECTION_IMAGES.men,
    altImage: COLLECTION_IMAGES.newArrivals,
    alt: 'Cropped charcoal technical wool jacket and wide pleated sand trousers',
    altDetail: 'Bonded nylon outerwear in warm sand and ivory',
    swatches: [
      { name: 'Deep Charcoal', className: 'bg-deep-charcoal', hex: '#252525' },
      { name: 'Soft Sand', className: 'bg-soft-sand', hex: '#E8E2D9' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    description:
      'Weather-resistant technical blouson with articulated raglan sleeves, gusseted chest pockets, and anodized matte hardware.',
    provenance: 'Japanese Technical Twill · Seoul Pattern Lab',
    featured: false,
  },
];

export const MATERIAL_FINISHES: MaterialFinishSpec[] = [
  {
    name: 'Silk Pearl',
    drapeIndex: '0.94 g/cm³',
    tensileRating: '420 N / 50mm',
    weaveNote: 'Liquid-reactive mulberry silk satin over fine technical backing.',
    filterClass: 'brightness-[1.03] contrast-[1.02] saturate-[0.96]',
    showMeshOverlay: false,
    tintOverlayClass: 'bg-gradient-to-tr from-warm-ivory/15 via-transparent to-pure-white/25',
  },
  {
    name: 'Brushed Bronze',
    drapeIndex: '1.12 g/cm³',
    tensileRating: '580 N / 50mm',
    weaveNote: 'Micro-burnished copper-polymer thread spun with raw Italian wool.',
    filterClass: 'sepia-[0.28] contrast-[1.08] brightness-[0.97] saturate-[1.25]',
    showMeshOverlay: false,
    tintOverlayClass: 'bg-gradient-to-br from-accent/20 via-transparent to-light-primary/25',
  },
  {
    name: 'Mesh Study',
    drapeIndex: '0.68 g/cm³',
    tensileRating: '710 N / 50mm',
    weaveNote: '3D-knitted monofilament lattice calibrated for zero-gravity airflow.',
    filterClass: 'grayscale-[0.65] contrast-[1.16] brightness-[1.02]',
    showMeshOverlay: true,
    tintOverlayClass: 'bg-gradient-to-t from-deep-charcoal/15 via-transparent to-light-tertiary/10',
  },
];

export const TRENDING_CAPSULES = [
  {
    id: 'monolith' as CapsuleSlug,
    label: 'Capsule 01',
    title: 'Monolith Outerwear',
    desc: 'Weather-sealed bonded wool coats and storm-flap parkas in sand and charcoal.',
    countText: 'Explore 14 Pieces',
  },
  {
    id: 'silk-knit' as CapsuleSlug,
    label: 'Capsule 02',
    title: 'Fluid Silk Knitwear',
    desc: 'Seamless 3D-knitted merino and mulberry silk layers in warm terracotta tones.',
    countText: 'Explore 09 Pieces',
  },
  {
    id: 'street-tailoring' as CapsuleSlug,
    label: 'Capsule 03',
    title: 'Modular Street Tailoring',
    desc: 'Wide-leg pleated poplin trousers and cropped jackets with concealed magnetic hardware.',
    countText: 'Explore 18 Pieces',
  },
];

export const SOCIAL_LOOKS: SocialLook[] = [
  {
    id: 'look-1',
    handle: '@veron.atelier',
    caption: 'Look 04 — Bonded Trench Coat styled over raw ivory poplin in Place des Vosges.',
    location: 'Paris, 3e Arrondissement',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrA6ACFIisKLIRqHPwYzb7muZqhXS7wVTue8GQxtoUU9xRg0SkaSVaCrtcveCmLU5-9ODk0M_IOy_pDFtyv6mkHcPL-R6HqCE5Pf3MMwjHTwsGmQW74WADkeVmnZUIb3N51Cxk1F8f7DusSRsVOezHvH7qw62f3q0pCy48vA6nUvtnAcct0Enhxj_Rw7S5_GYShlyL24kGYbRI5g-auzvWQ72R_hd2X0GW9wrSnI1M9GxYw',
    alt: 'Street editorial look in oversized ivory technical coat',
    featuredProductId: 'bonded-trench-coat',
  },
  {
    id: 'look-2',
    handle: '@veron.atelier',
    caption: 'Saddle-stitched burnished terracotta knitwear & vegetable-tanned leather detailing.',
    location: 'Milan Textile Workshop',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCANVxt-ZS8RJYgtqep_AXpBIHALOfuzG0CajiQN7tVfMYSedqQLfS7Rf_hFGIxtPvD5bnXRG7PtjAfj7mvalOuZ9NiFuXuW9P3-Bru11T_s39JAbOTgqHO6Bgb5VH3UPb3S6roR3MwNti4vhgv2YqJEnsMkcaFcV2-chqbhHoapBXGYmQxJR1rDypVXhJtCHLijOSwlZC2GJbEW1agZk6Zt_ZHHOn3zB57JgOhk8Uda3E',
    alt: 'Hand-stitched burnished terracotta leather bag detail',
    featuredProductId: 'ribbed-merino-silk-knit',
  },
  {
    id: 'look-3',
    handle: '@veron.atelier',
    caption: 'Inside the Hannam-dong flagship showroom: suspended brushed steel rail & limestone plinths.',
    location: 'Seoul, Yongsan-gu',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDgcJt6BSA7Ew_R2YVtFFKm3U54vgU6u3_ClkiIl1UR5dvjOVHQUabbkGsieuyBMLelLehi5f-fHXX6nTCCZ8p1Ahbt8GQdwv7ynDCdOXXZY3OeV4VL989vas_APJ20NXZCJ-bEZP4PQDo_ylJozAuz8QAN7vXI792zWuUEffiqmtDr6Gh7zbvgPz2aV0-SX93H2qnVFwUl8eHaBuE2wrLNPbBKHOFygN2woyHlKuLP4eA',
    alt: 'VÉRON minimalist showroom with suspended steel rail',
    featuredProductId: 'cropped-studio-blazer',
  },
  {
    id: 'look-4',
    handle: '@veron.atelier',
    caption: 'Edition 04 silhouette study: sculpted raw ivory poplin under afternoon studio skylight.',
    location: 'Paris Atelier',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCQPEIyiL1MbXPcCsp154lbswZeMoc85Nn6W5xvldaLmOB3AojVTZqrPVK_Run-jL6yI51y0kWNBCPPpgldilLqU5UV-pW6kgt2Rb-CcypYgT4hhhVanIgOcQ_E3WQ0p8c0FE6aVkYRhMbbBwzXvzfgt1yE-52dsTj52Bvk8DAMnUAGR-zJvrsQe_VRgxUbCACrArHgIneQ8RpmFNkKBl74Vh6g6AtsCyUzIVtIkTQgMis',
    alt: 'Editorial portrait in sculpted ivory hood and slim eyewear',
    featuredProductId: 'pleated-poplin-trousers',
  },
];

export interface SupportArticle {
  id: string;
  title: string;
  eyebrow: string;
  summary: string;
  details: string[];
}

export const SUPPORT_ARTICLES: Record<string, SupportArticle> = {
  shipping: {
    id: 'shipping',
    title: 'Shipping & Express Delivery',
    eyebrow: 'Global Logistics',
    summary: 'Complimentary express courier dispatch on all orders above $400 USD.',
    details: [
      'Paris, London & EU: 1–2 business days via DHL Express Climate Neutral.',
      'North America & Seoul: 2–3 business days with pre-cleared duties and taxes.',
      'All garments arrive in reusable unbleached cotton dust bags inside archival boxes.',
    ],
  },
  returns: {
    id: 'returns',
    title: 'Returns & Exchanges',
    eyebrow: 'Client Assurance',
    summary: 'Complimentary 21-day return and instant size exchange pickup.',
    details: [
      'Garments must remain unworn with original atelier tags and security seal intact.',
      'Instant courier pickup can be scheduled directly through Client Concierge.',
      'Refunds are processed within 48 hours of atelier inspection.',
    ],
  },
  care: {
    id: 'care',
    title: 'Garment Care & Sizing',
    eyebrow: 'Textile Longevity',
    summary: 'Engineered fabrics require gentle low-temperature maintenance.',
    details: [
      'Technical Bonded Wool: Spot clean with damp cloth or dry clean hydrocarbon only.',
      'Merino-Silk Knitwear: Hand wash cold with pH-neutral soap; dry flat away from direct heat.',
      'Fits are intentionally architectural. Take your standard size for intended drape, or size down for a closer shoulder line.',
    ],
  },
  appointments: {
    id: 'appointments',
    title: 'Private Appointments',
    eyebrow: 'Paris · Seoul · Milan',
    summary: 'One-on-one fitting sessions and archival textile previews.',
    details: [
      'Paris Marais Salon: 18 Rue des Francs-Bourgeois — Tue to Sat, 10:00–19:00.',
      'Seoul Hannam Flagship: Itaewon-ro 54-gil — Daily, 11:00–20:00.',
      'Bespoke tailoring adjustments are included with every private showroom appointment.',
    ],
  },
  concierge: {
    id: 'concierge',
    title: 'Contact Concierge',
    eyebrow: 'Client Care Desk',
    summary: 'Direct assistance from our Paris and Seoul atelier specialists.',
    details: [
      'Client Advisory: concierge@veron-studio.example',
      'Press & Showroom Inquiries: press@veron-studio.example',
      'Live response window: Monday–Saturday, 09:00–20:00 CET / KST.',
    ],
  },
  privacy: {
    id: 'privacy',
    title: 'Privacy Policy',
    eyebrow: 'Legal Notice',
    summary: 'Minimal data retention for order fulfillment and private dispatches.',
    details: [
      'We never sell or share client profiles with third-party data brokers.',
      'Session bag and wishlist preferences remain stored locally in your browser.',
    ],
  },
  terms: {
    id: 'terms',
    title: 'Terms of Service',
    eyebrow: 'Legal Notice',
    summary: 'Standard terms governing VÉRON direct-to-client purchases.',
    details: [
      'Edition 04 pieces are produced in numbered batches subject to textile availability.',
      'All prices reflect regional currency conversion and applicable taxes where noted.',
    ],
  },
};
