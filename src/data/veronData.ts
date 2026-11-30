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
    image: '/images/hero/hero-01-architectural-form.webp',
    alt: 'Slide 01 Architectural Form: two models outside the stone VÉRON flagship, one in a dark utility jacket over a sand hoodie and cargo trousers, the other in a black cropped tank, bomber and cargo trousers',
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
    image: '/images/hero/hero-02-street-culture.webp',
    alt: 'Slide 02 Modern Street Culture: two models against a sunlit concrete wall bearing the VÉRON logo, one in a black bomber and cargo trousers, the other in an ivory overshirt, cropped top and wide-leg cargo trousers',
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
    image: '/images/hero/hero-03-edition-04.webp',
    alt: 'Slide 03 Edition 04: two models seated on sunlit stone steps beside the VÉRON sign, one in a black chunky knit, the other in an ivory half-zip with wide-leg trousers',
  },
];

export const COLLECTION_IMAGES = {
  women: '/images/collections/collection-women.webp',
  men: '/images/collections/collection-men.webp',
  newArrivals: '/images/collections/collection-new-arrivals.webp',
  brandStory: '/images/brand/brand-story-atelier.webp',
  sculpture3d: '/images/atelier/fabric-sculpture.webp',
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
    image: '/images/products/bonded-trench-coat/primary.webp',
    altImage: '/images/products/bonded-trench-coat/detail.webp',
    alt: 'Bonded Technical Trench Coat in Soft Sand',
    altDetail: 'Bonded Technical Trench Coat in Soft Sand, back view with storm flap, centre vent and tied belt',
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
    image: '/images/products/cropped-studio-blazer/primary.webp',
    altImage: '/images/products/cropped-studio-blazer/detail.webp',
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
    image: '/images/products/ribbed-merino-silk-knit/primary.webp',
    altImage: '/images/products/ribbed-merino-silk-knit/detail.webp',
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
    image: '/images/products/pleated-poplin-trousers/primary.webp',
    altImage: '/images/products/pleated-poplin-trousers/detail.webp',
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
    image: '/images/products/draped-silk-atelier-dress/primary.webp',
    altImage: '/images/products/draped-silk-atelier-dress/detail.webp',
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
    image: '/images/products/modular-utility-blouson/primary.webp',
    altImage: '/images/products/modular-utility-blouson/detail.webp',
    alt: 'Modular Utility Blouson in Deep Charcoal: bonded-nylon blouson with ribbed stand collar, raglan sleeves and two large flap bellows pockets',
    altDetail: 'Modular Utility Blouson close-up: charcoal bonded-nylon flap bellows pocket and gusset, raglan seam and matte gunmetal zip pull',
    swatches: [
      { name: 'Deep Charcoal', className: 'bg-deep-charcoal', hex: '#252525' },
      { name: 'Soft Sand', className: 'bg-soft-sand', hex: '#E8E2D9' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    description:
      'Weather-resistant technical blouson with articulated raglan sleeves, two large flap bellows pockets running from chest to waist, and matte gunmetal hardware.',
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
    image: '/images/lookbook/look-01-paris-arcade.webp',
    alt: 'Street editorial look under a stone arcade: the Soft Sand bonded trench coat worn open over ivory layers and wide trousers',
    featuredProductId: 'bonded-trench-coat',
  },
  {
    id: 'look-2',
    handle: '@veron.atelier',
    caption: 'Saddle-stitched burnished terracotta knitwear & vegetable-tanned leather detailing.',
    location: 'Milan Textile Workshop',
    image: '/images/lookbook/look-02-milan-workshop.webp',
    alt: 'Burnished terracotta diagonal-rib knit beside a hand-stitched tan leather bag on a travertine workbench',
    featuredProductId: 'ribbed-merino-silk-knit',
  },
  {
    id: 'look-3',
    handle: '@veron.atelier',
    caption: 'Inside the Hannam-dong flagship showroom: suspended brushed steel rail & limestone plinths.',
    location: 'Seoul, Yongsan-gu',
    image: '/images/lookbook/look-03-seoul-showroom.webp',
    alt: 'VÉRON minimalist showroom: the charcoal cropped blazer hanging on a suspended brushed-steel rail beside limestone plinths',
    featuredProductId: 'cropped-studio-blazer',
  },
  {
    id: 'look-4',
    handle: '@veron.atelier',
    caption: 'Edition 04 silhouette study: sculpted raw ivory poplin under afternoon studio skylight.',
    location: 'Paris Atelier',
    image: '/images/lookbook/look-04-paris-atelier.webp',
    alt: 'Full-length portrait of a dark-haired woman under a skylight in a white plaster studio, wearing warm ivory double-pleated wide-leg trousers and a sleeveless ivory top',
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
