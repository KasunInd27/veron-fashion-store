'use client';

import {
  CURRENCY_CONFIG,
  CurrencyCode,
  ProductCategory,
} from '../data/veronData';

interface FooterProps {
  currency: CurrencyCode;
  onCurrencyChange: (currency: CurrencyCode) => void;
  onSelectCategory: (cat: ProductCategory) => void;
  onOpenSupport: (articleId: string) => void;
}

export function Footer({
  currency,
  onCurrencyChange,
  onSelectCategory,
  onOpenSupport,
}: FooterProps) {
  const scrollTo = (id: string, cat?: ProductCategory) => {
    if (cat) onSelectCategory(cat);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-light-surface text-light-on-surface pt-gutter-xl lg:pt-section pb-gutter-xl">
      <div className="max-w-[1440px] mx-auto px-gutter-lg lg:px-page-margin">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-gutter-xl pb-gutter-xl border-b border-light-outline-variant/40">
          {/* Brand Column */}
          <div className="lg:col-span-4 flex flex-col gap-gutter-md">
            <span className="font-headline text-headline-md text-light-on-surface">
              VÉRON
            </span>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-xs text-pretty">
              Contemporary international fashion house blending futuristic streetwear, editorial tailoring, and experimental 3D textile research.
            </p>
            <span className="font-mono text-mono-sm text-light-on-surface-variant">
              PARIS · SEOUL · MILAN
            </span>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3 flex flex-col gap-gutter-sm items-start">
            <span className="font-label text-label-sm uppercase tracking-widest text-light-on-surface-variant mb-1">
              Navigation
            </span>
            <a
              href="#featured"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('featured', 'Women');
              }}
              className="font-body text-body-md text-light-on-surface hover:text-light-primary transition-colors"
            >
              Women
            </a>
            <a
              href="#featured"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('featured', 'Men');
              }}
              className="font-body text-body-md text-light-on-surface hover:text-light-primary transition-colors"
            >
              Men
            </a>
            <a
              href="#featured"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('featured', 'New Arrivals');
              }}
              className="font-body text-body-md text-light-on-surface hover:text-light-primary transition-colors"
            >
              New Arrivals
            </a>
            <a
              href="#story"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('story');
              }}
              className="font-body text-body-md text-light-on-surface hover:text-light-primary transition-colors"
            >
              Brand Story
            </a>
            <a
              href="#immersive-3d"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('immersive-3d');
              }}
              className="font-body text-body-md text-light-on-surface hover:text-light-primary transition-colors"
            >
              3D Atelier
            </a>
          </div>

          {/* Client Care Column */}
          <div className="lg:col-span-3 flex flex-col gap-gutter-sm items-start">
            <span className="font-label text-label-sm uppercase tracking-widest text-light-on-surface-variant mb-1">
              Client Support
            </span>
            <button
              type="button"
              onClick={() => onOpenSupport('shipping')}
              className="font-body text-body-md text-light-on-surface hover:text-light-primary transition-colors text-left"
            >
              Shipping &amp; Express Delivery
            </button>
            <button
              type="button"
              onClick={() => onOpenSupport('returns')}
              className="font-body text-body-md text-light-on-surface hover:text-light-primary transition-colors text-left"
            >
              Returns &amp; Exchanges
            </button>
            <button
              type="button"
              onClick={() => onOpenSupport('care')}
              className="font-body text-body-md text-light-on-surface hover:text-light-primary transition-colors text-left"
            >
              Garment Care &amp; Sizing
            </button>
            <button
              type="button"
              onClick={() => onOpenSupport('appointments')}
              className="font-body text-body-md text-light-on-surface hover:text-light-primary transition-colors text-left"
            >
              Private Appointments
            </button>
            <button
              type="button"
              onClick={() => onOpenSupport('concierge')}
              className="font-body text-body-md text-light-on-surface hover:text-light-primary transition-colors text-left"
            >
              Contact Concierge
            </button>
          </div>

          {/* Region, Social & Legal */}
          <div className="lg:col-span-2 flex flex-col gap-gutter-sm items-start">
            <span className="font-label text-label-sm uppercase tracking-widest text-light-on-surface-variant mb-1">
              Social &amp; Region
            </span>
            <a
              href="#trending"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('trending');
              }}
              className="font-body text-body-md text-light-on-surface hover:text-light-primary transition-colors"
            >
              Instagram
            </a>
            <a
              href="#story"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('story');
              }}
              className="font-body text-body-md text-light-on-surface hover:text-light-primary transition-colors"
            >
              Editorial Journal
            </a>
            <a
              href="#collections"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('collections');
              }}
              className="font-body text-body-md text-light-on-surface hover:text-light-primary transition-colors"
            >
              Lookbook Archive
            </a>

            <div className="mt-gutter-sm w-full">
              <label htmlFor="region-currency-select" className="sr-only">
                Region and currency
              </label>
              <select
                id="region-currency-select"
                value={currency}
                onChange={(e) => onCurrencyChange(e.target.value as CurrencyCode)}
                className="w-full bg-light-surface-container-lowest border border-light-outline-variant/70 rounded-xs px-2.5 py-1.5 font-mono text-mono-sm text-light-on-surface focus:border-light-primary focus:outline-none"
              >
                {(Object.keys(CURRENCY_CONFIG) as CurrencyCode[]).map((code) => (
                  <option key={code} value={code}>
                    {CURRENCY_CONFIG[code].label}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={() => onOpenSupport('privacy')}
              className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary mt-gutter-xs"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenSupport('terms')}
              className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary"
            >
              Terms of Service
            </button>
          </div>
        </div>

        <div className="pt-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
          <span className="font-mono text-mono-sm text-light-on-surface-variant">
            © 2026 VÉRON STUDIO. PARIS · SEOUL · MILAN.
          </span>
          <span className="font-mono text-mono-sm text-light-on-surface-variant">
            ALL RIGHTS RESERVED
          </span>
        </div>
      </div>
    </footer>
  );
}
