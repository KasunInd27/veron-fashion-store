'use client';

import { useState } from 'react';
import { ProductCategory } from '../data/veronData';

interface NavbarProps {
  activeSection: string;
  bagCount: number;
  wishlistCount: number;
  onSelectCategory: (cat: ProductCategory) => void;
  onOpenSearch: () => void;
  onOpenAccount: () => void;
  onOpenWishlist: () => void;
  onOpenBag: () => void;
}

export function Navbar({
  activeSection,
  bagCount,
  wishlistCount,
  onSelectCategory,
  onOpenSearch,
  onOpenAccount,
  onOpenWishlist,
  onOpenBag,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (sectionId: string, category?: ProductCategory) => {
    setMobileOpen(false);
    if (category) {
      onSelectCategory(category);
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-light-surface/85 backdrop-blur-md border-b border-light-outline-variant/40">
      <div className="max-w-[1440px] mx-auto px-gutter-lg lg:px-page-margin h-20 grid grid-cols-3 items-center gap-gutter-md">
        {/* Mobile Menu Toggle & Desktop Primary Navigation Left */}
        <div className="flex items-center">
          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 text-light-on-surface hover:text-light-primary transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
          >
            <span className="material-symbols-outlined text-[22px]">
              {mobileOpen ? 'close' : 'menu'}
            </span>
          </button>

          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-gutter-lg">
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('hero');
              }}
              className={`font-label text-label-sm uppercase tracking-widest pb-0.5 transition-colors duration-state-change whitespace-nowrap shrink-0 ${
                activeSection === 'hero'
                  ? 'text-light-primary border-b border-light-primary'
                  : 'text-light-on-surface hover:text-light-primary'
              }`}
            >
              Home
            </a>
            <a
              href="#featured"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('featured', 'All');
              }}
              className={`font-label text-label-sm uppercase tracking-widest pb-0.5 transition-colors duration-state-change whitespace-nowrap shrink-0 ${
                activeSection === 'featured'
                  ? 'text-light-primary border-b border-light-primary'
                  : 'text-light-on-surface hover:text-light-primary'
              }`}
            >
              Shop
            </a>
            <a
              href="#featured"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('featured', 'Men');
              }}
              className="font-label text-label-sm uppercase tracking-widest text-light-on-surface hover:text-light-primary transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              Men
            </a>
            <a
              href="#featured"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('featured', 'Women');
              }}
              className="font-label text-label-sm uppercase tracking-widest text-light-on-surface hover:text-light-primary transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              Women
            </a>
            <a
              href="#collections"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('collections');
              }}
              className={`font-label text-label-sm uppercase tracking-widest pb-0.5 transition-colors duration-state-change whitespace-nowrap shrink-0 ${
                activeSection === 'collections'
                  ? 'text-light-primary border-b border-light-primary'
                  : 'text-light-on-surface hover:text-light-primary'
              }`}
            >
              Collections
            </a>
            <a
              href="#story"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('story');
              }}
              className={`font-label text-label-sm uppercase tracking-widest pb-0.5 transition-colors duration-state-change whitespace-nowrap shrink-0 ${
                activeSection === 'story'
                  ? 'text-light-primary border-b border-light-primary'
                  : 'text-light-on-surface hover:text-light-primary'
              }`}
            >
              About
            </a>
          </nav>
        </div>

        {/* Centered Brand Wordmark */}
        <div className="flex justify-center">
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('hero');
            }}
            className="inline-flex items-center gap-gutter-sm group whitespace-nowrap shrink-0"
            aria-label="VÉRON Home"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change"
            >
              <path d="M4 5L12 19L20 5" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="12" cy="9" r="2.5" stroke="currentColor" strokeWidth="1.25" />
            </svg>
            <span className="font-headline text-headline-md tracking-wider text-light-on-surface">
              VÉRON
            </span>
          </a>
        </div>

        {/* Utility Actions Right */}
        <div className="flex items-center justify-end gap-gutter-xs sm:gap-gutter-sm">
          <button
            type="button"
            aria-label="Search catalog"
            onClick={onOpenSearch}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full text-light-on-surface hover:bg-light-surface-container-highest hover:text-light-primary transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
          >
            <span className="material-symbols-outlined text-[20px]">search</span>
          </button>
          <button
            type="button"
            aria-label="Account"
            onClick={onOpenAccount}
            className="hidden sm:inline-flex items-center justify-center w-10 h-10 rounded-full text-light-on-surface hover:bg-light-surface-container-highest hover:text-light-primary transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
          >
            <span className="material-symbols-outlined text-[20px]">person</span>
          </button>
          <button
            type="button"
            aria-label={`Wishlist (${wishlistCount} saved)`}
            onClick={onOpenWishlist}
            className="relative hidden sm:inline-flex items-center justify-center w-10 h-10 rounded-full text-light-on-surface hover:bg-light-surface-container-highest hover:text-light-primary transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
          >
            <span
              className="material-symbols-outlined text-[20px]"
              style={{ fontVariationSettings: wishlistCount > 0 ? "'FILL' 1" : "'FILL' 0" }}
            >
              favorite
            </span>
            {wishlistCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-light-primary" />
            )}
          </button>
          <button
            type="button"
            onClick={onOpenBag}
            aria-label={`Shopping bag with ${bagCount} items`}
            className="relative inline-flex items-center justify-center gap-gutter-xs px-3 h-10 rounded-full bg-light-surface-container-lowest border border-light-outline-variant/60 text-light-on-surface hover:border-light-primary transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
          >
            <span className="material-symbols-outlined text-[19px]">shopping_bag</span>
            <span
              aria-hidden="true"
              className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-light-primary text-light-on-primary font-mono tabular-nums"
            >
              <span className="text-mono-sm">{bagCount}</span>
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-light-outline-variant/40 bg-light-surface/95 backdrop-blur-md px-gutter-lg py-gutter-lg">
          <nav className="flex flex-col gap-gutter-md" aria-label="Mobile navigation">
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('hero');
              }}
              className="font-label text-label-lg uppercase tracking-widest text-light-primary"
            >
              Home
            </a>
            <a
              href="#featured"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('featured', 'All');
              }}
              className="font-label text-label-lg uppercase tracking-widest text-light-on-surface"
            >
              Shop
            </a>
            <a
              href="#featured"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('featured', 'Men');
              }}
              className="font-label text-label-lg uppercase tracking-widest text-light-on-surface"
            >
              Men
            </a>
            <a
              href="#featured"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('featured', 'Women');
              }}
              className="font-label text-label-lg uppercase tracking-widest text-light-on-surface"
            >
              Women
            </a>
            <a
              href="#collections"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('collections');
              }}
              className="font-label text-label-lg uppercase tracking-widest text-light-on-surface"
            >
              Collections
            </a>
            <a
              href="#story"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('story');
              }}
              className="font-label text-label-lg uppercase tracking-widest text-light-on-surface"
            >
              About
            </a>
            <div className="pt-gutter-sm border-t border-light-outline-variant/40 flex items-center gap-gutter-md">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenWishlist();
                }}
                className="font-label text-label-sm uppercase tracking-widest text-light-on-surface-variant hover:text-light-primary"
              >
                Wishlist ({wishlistCount})
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenAccount();
                }}
                className="font-label text-label-sm uppercase tracking-widest text-light-on-surface-variant hover:text-light-primary"
              >
                Clientele
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
