'use client';

import { COLLECTION_IMAGES, ProductCategory } from '../data/veronData';
import { ResilientImage } from './ResilientImage';

interface CollectionsSectionProps {
  onSelectCollection: (category: ProductCategory) => void;
}

export function CollectionsSection({ onSelectCollection }: CollectionsSectionProps) {
  const handleSelect = (e: React.MouseEvent, category: ProductCategory) => {
    e.preventDefault();
    onSelectCollection(category);
    const target = document.getElementById('featured');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="collections"
      className="max-w-[1440px] mx-auto px-gutter-lg lg:px-page-margin py-gutter-xl lg:py-section"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
        <div>
          <span className="font-mono text-mono-sm uppercase tracking-widest text-light-primary">
            01 / Curated Silhouettes
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface mt-gutter-xs text-balance">
            Seasonal Collections
          </h2>
        </div>
        <p className="font-body text-body-md text-light-on-surface-variant max-w-md text-pretty">
          Editorial proportions across menswear, womenswear, and limited-run technical capsules.
        </p>
      </div>

      {/* Asymmetric 12-Column Editorial Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        {/* Women: Tall Left Editorial Feature (5 cols) */}
        <a
          href="#featured"
          onClick={(e) => handleSelect(e, 'Women')}
          className="lg:col-span-5 group relative block overflow-hidden rounded-sm bg-light-surface-container-highest"
        >
          <div className="aspect-[3/4] overflow-hidden">
            <ResilientImage
              src={COLLECTION_IMAGES.women}
              alt="Womenswear collection: model in an ivory ribbed crop top, oversized sand jacket and brown cargo trousers against a sunlit concrete wall"
              fallbackLabel="01 / Women · Draped Geometry"
              className="w-full h-full object-cover transition-transform duration-image-reveal ease-image-reveal group-hover:scale-[1.03]"
            />
          </div>
          <div className="p-gutter-lg bg-light-surface-container-lowest border-t border-light-outline-variant/30 flex items-end justify-between gap-gutter-md">
            <div>
              <span className="font-mono text-mono-sm uppercase tracking-widest text-light-primary">
                01 / Women
              </span>
              <h3 className="font-headline text-headline-md text-light-on-surface mt-1">
                Draped Geometry
              </h3>
            </div>
            <span className="material-symbols-outlined text-[22px] text-light-on-surface group-hover:translate-x-1 transition-transform duration-state-change">
              arrow_forward
            </span>
          </div>
        </a>

        {/* Right Column: Staggered Men (4 cols) + New Arrivals Wide (7 cols below) */}
        <div className="lg:col-span-7 flex flex-col gap-gutter-xl">
          <div className="grid grid-cols-1 md:grid-cols-7 gap-gutter-xl items-end">
            {/* Men Editorial Feature */}
            <a
              href="#featured"
              onClick={(e) => handleSelect(e, 'Men')}
              className="md:col-span-4 group relative block overflow-hidden rounded-sm bg-light-surface-container-highest"
            >
              <div className="aspect-[3/4] overflow-hidden">
                <ResilientImage
                  src={COLLECTION_IMAGES.men}
                  alt="Menswear collection: model in a black overshirt, white VÉRON tee and sand pleated trousers against a limestone wall"
                  fallbackLabel="02 / Men · Modular Utility"
                  className="w-full h-full object-cover transition-transform duration-image-reveal ease-image-reveal group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-gutter-lg bg-light-surface-container-lowest border-t border-light-outline-variant/30 flex items-end justify-between gap-gutter-md">
                <div>
                  <span className="font-mono text-mono-sm uppercase tracking-widest text-light-primary">
                    02 / Men
                  </span>
                  <h3 className="font-headline text-headline-md text-light-on-surface mt-1">
                    Modular Utility
                  </h3>
                </div>
                <span className="material-symbols-outlined text-[22px] text-light-on-surface group-hover:translate-x-1 transition-transform duration-state-change">
                  arrow_forward
                </span>
              </div>
            </a>

            {/* Editorial Magazine Pull-Note */}
            <div className="md:col-span-3 p-gutter-lg bg-light-surface-container-highest rounded-sm flex flex-col justify-between gap-gutter-lg">
              <span className="font-mono text-mono-sm uppercase tracking-widest text-light-on-surface-variant">
                Atelier Note
              </span>
              <p className="font-headline text-headline-md text-light-on-surface text-pretty">
                “Precision seams meet weightless natural drape.”
              </p>
              <span className="font-body text-body-md text-light-on-surface-variant">
                Every silhouette is patterned in 3D before a single yard of fabric is cut.
              </span>
            </div>
          </div>

          {/* New Arrivals Wide Horizontal Feature */}
          <a
            href="#featured"
            onClick={(e) => handleSelect(e, 'New Arrivals')}
            className="group relative block overflow-hidden rounded-sm bg-light-surface-container-highest"
          >
            <div className="aspect-[16/9] overflow-hidden">
              <ResilientImage
                src={COLLECTION_IMAGES.newArrivals}
                alt="New Arrivals: two models seated on stone steps in oversized brown and ivory VÉRON hoodies with wide-leg trousers"
                fallbackLabel="03 / New Arrivals · Edition 04"
                className="w-full h-full object-cover transition-transform duration-image-reveal ease-image-reveal group-hover:scale-[1.03]"
              />
            </div>
            <div className="p-gutter-lg bg-light-surface-container-lowest border-t border-light-outline-variant/30 flex items-center justify-between gap-gutter-md">
              <div>
                <span className="font-mono text-mono-sm uppercase tracking-widest text-light-primary">
                  03 / New Arrivals
                </span>
                <h3 className="font-headline text-headline-md text-light-on-surface mt-1">
                  Edition 04 — Sunlit Technicalwear
                </h3>
              </div>
              <span className="inline-flex items-center gap-gutter-xs font-label text-label-lg uppercase tracking-widest text-light-primary whitespace-nowrap shrink-0">
                View Drop
                <span className="material-symbols-outlined text-[18px] group-hover:translate-x-1 transition-transform duration-state-change">
                  arrow_forward
                </span>
              </span>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
