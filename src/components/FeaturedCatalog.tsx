'use client';

import { useState } from 'react';
import {
  CapsuleSlug,
  CurrencyCode,
  formatPrice,
  ProductCategory,
  ProductItem,
} from '../data/veronData';
import { ResilientImage } from './ResilientImage';

interface FeaturedCatalogProps {
  products: ProductItem[];
  currency: CurrencyCode;
  activeCategory: ProductCategory;
  activeCapsule: CapsuleSlug | null;
  showAll: boolean;
  wishlistIds: string[];
  onCategoryChange: (cat: ProductCategory) => void;
  onClearCapsule: () => void;
  onToggleShowAll: () => void;
  onToggleWishlist: (productId: string) => void;
  onQuickAdd: (product: ProductItem, colorName: string) => void;
  onOpenProduct: (product: ProductItem, selectedColor: string) => void;
}

const CATEGORIES: ProductCategory[] = ['All', 'Women', 'Men', 'New Arrivals'];

export function FeaturedCatalog({
  products,
  currency,
  activeCategory,
  activeCapsule,
  showAll,
  wishlistIds,
  onCategoryChange,
  onClearCapsule,
  onToggleShowAll,
  onToggleWishlist,
  onQuickAdd,
  onOpenProduct,
}: FeaturedCatalogProps) {
  const [selectedSwatches, setSelectedSwatches] = useState<Record<string, string>>({});

  const filteredProducts = products.filter((item) => {
    if (activeCapsule && item.capsule !== activeCapsule) return false;
    if (activeCategory !== 'All' && !item.category.includes(activeCategory)) return false;
    if (!showAll && activeCategory === 'All' && !activeCapsule) {
      return Boolean(item.featured);
    }
    return true;
  });

  const getActiveColor = (item: ProductItem) =>
    selectedSwatches[item.id] || item.swatches[0]?.name || item.defaultColorLabel;

  const shortColorName = (fullName: string) => {
    const parts = fullName.split(' ');
    return parts[parts.length - 1];
  };

  return (
    <section
      id="featured"
      className="bg-light-surface-container-lowest border-y border-light-outline-variant/30 py-gutter-xl lg:py-section"
    >
      <div className="max-w-[1440px] mx-auto px-gutter-lg lg:px-page-margin">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md mb-gutter-lg">
          <div>
            <span className="font-mono text-mono-sm uppercase tracking-widest text-light-primary">
              02 / Ready-to-Wear
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface mt-gutter-xs">
              Featured Pieces
            </h2>
          </div>

          <button
            type="button"
            onClick={onToggleShowAll}
            className="inline-flex items-center gap-gutter-xs font-label text-label-lg uppercase tracking-widest text-light-on-surface hover:text-light-primary transition-colors duration-state-change whitespace-nowrap shrink-0"
          >
            <span>{showAll ? 'Show Curated 4' : 'Shop All Pieces'}</span>
            <span className="material-symbols-outlined text-[18px]">
              {showAll ? 'unfold_less' : 'arrow_forward'}
            </span>
          </button>
        </div>

        {/* Interactive Category Filter Row */}
        <div className="flex flex-wrap items-center justify-between gap-gutter-md mb-gutter-xl pb-gutter-md border-b border-light-outline-variant/30">
          <div className="flex flex-wrap items-center gap-gutter-sm" role="tablist" aria-label="Filter collection">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat && !activeCapsule;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    onClearCapsule();
                    onCategoryChange(cat);
                  }}
                  className={`px-gutter-md py-1.5 rounded-full font-label text-label-sm uppercase tracking-widest transition-colors duration-state-change whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-light-on-surface text-light-surface'
                      : 'bg-light-surface border border-light-outline-variant/60 text-light-on-surface-variant hover:border-light-primary hover:text-light-on-surface'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
            {activeCapsule && (
              <button
                type="button"
                onClick={onClearCapsule}
                className="inline-flex items-center gap-1.5 px-gutter-md py-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm uppercase tracking-widest whitespace-nowrap shrink-0"
              >
                <span>Capsule: {activeCapsule.replace('-', ' ')}</span>
                <span className="material-symbols-outlined text-[14px]">close</span>
              </button>
            )}
          </div>

          <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
            {filteredProducts.length} {filteredProducts.length === 1 ? 'Piece' : 'Pieces'}
          </span>
        </div>

        {/* 4-Column Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          {filteredProducts.map((item) => {
            const isWishlisted = wishlistIds.includes(item.id);
            const activeColor = getActiveColor(item);

            return (
              <article
                key={item.id}
                className="group flex flex-col bg-light-surface border border-light-outline-variant/40 rounded-sm overflow-hidden transition-colors duration-state-change hover:border-light-outline h-full"
              >
                <div className="relative aspect-[3/4] bg-light-surface-container-low overflow-hidden">
                  <button
                    type="button"
                    onClick={() => onOpenProduct(item, activeColor)}
                    aria-label={`View details for ${item.name}`}
                    className="block w-full h-full text-left"
                  >
                    <ResilientImage
                      src={item.image}
                      alt={item.alt}
                      fallbackLabel={item.name}
                      className="w-full h-full object-cover transition-transform duration-image-reveal ease-image-reveal group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 w-full h-full opacity-0 transition-opacity duration-image-reveal ease-image-reveal group-hover:opacity-100 pointer-events-none">
                      <ResilientImage
                        src={item.altImage}
                        alt={item.altDetail}
                        fallbackLabel={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </button>

                  {item.badge && (
                    <span
                      className={`absolute top-3 left-3 z-10 px-2.5 py-1 rounded-xs uppercase tracking-widest pointer-events-none ${
                        item.badge === 'Best Seller'
                          ? 'bg-light-primary text-light-on-primary'
                          : 'bg-light-surface-container-lowest/95 text-light-on-surface border border-light-outline-variant/50'
                      }`}
                    >
                      <span className="font-label text-label-sm">{item.badge}</span>
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => onToggleWishlist(item.id)}
                    aria-label={
                      isWishlisted
                        ? `Remove ${item.name} from wishlist`
                        : `Add ${item.name} to wishlist`
                    }
                    aria-pressed={isWishlisted}
                    className={`absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-light-surface-container-lowest/90 flex items-center justify-center transition-colors duration-state-change hover:text-light-primary ${
                      isWishlisted ? 'text-light-primary' : 'text-light-on-surface'
                    }`}
                  >
                    <span
                      className="material-symbols-outlined text-[18px]"
                      style={{ fontVariationSettings: isWishlisted ? "'FILL' 1" : "'FILL' 0" }}
                    >
                      favorite
                    </span>
                  </button>
                </div>

                <div className="p-gutter-md flex flex-col gap-gutter-sm flex-1 justify-between bg-light-surface-container-lowest">
                  <div className="flex items-start justify-between gap-gutter-sm">
                    <div>
                      <button
                        type="button"
                        onClick={() => onOpenProduct(item, activeColor)}
                        className="text-left font-title text-title-md text-light-on-surface hover:text-light-primary transition-colors"
                      >
                        {item.name}
                      </button>
                      <p className="font-body text-body-md text-light-on-surface-variant">
                        {item.material} · {shortColorName(activeColor)}
                      </p>
                    </div>
                    <span className="font-mono text-mono-md tabular-nums text-light-on-surface shrink-0">
                      {formatPrice(item.priceUsd, currency)}
                    </span>
                  </div>

                  <footer className="pt-gutter-sm flex items-center justify-between border-t border-light-outline-variant/30">
                    <div className="flex items-center gap-2" role="group" aria-label="Color variations">
                      {item.swatches.map((swatch) => {
                        const selected = activeColor === swatch.name;
                        return (
                          <button
                            key={swatch.name}
                            type="button"
                            aria-label={swatch.name}
                            aria-pressed={selected}
                            onClick={() =>
                              setSelectedSwatches((prev) => ({
                                ...prev,
                                [item.id]: swatch.name,
                              }))
                            }
                            className={`w-3.5 h-3.5 rounded-full transition-shadow ${swatch.className} ${
                              selected ? 'ring-1 ring-light-on-surface ring-offset-2' : ''
                            }`}
                          />
                        );
                      })}
                    </div>

                    <button
                      type="button"
                      onClick={() => onQuickAdd(item, activeColor)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-light-inverse-surface text-light-inverse-on-surface rounded-xs uppercase tracking-widest transition-colors duration-state-change hover:bg-light-primary whitespace-nowrap shrink-0"
                    >
                      <span className="font-label text-label-sm">Quick Add</span>
                    </button>
                  </footer>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
