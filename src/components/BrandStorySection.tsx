'use client';

import { COLLECTION_IMAGES } from '../data/veronData';
import { ResilientImage } from './ResilientImage';

export function BrandStorySection() {
  const scrollTo3D = (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById('immersive-3d');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="story"
      className="bg-light-surface-container-highest py-gutter-xl lg:py-section"
    >
      <div className="max-w-[1440px] mx-auto px-gutter-lg lg:px-page-margin">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          {/* Asymmetrical Left Editorial Imagery */}
          <div className="lg:col-span-7 relative">
            <div className="rounded-sm overflow-hidden border border-light-outline-variant/50 aspect-[4/3]">
              <ResilientImage
                src={COLLECTION_IMAGES.brandStory}
                alt="VÉRON atelier designer draping heavy raw ivory silk on a sculptural dress form in sunlit studio"
                fallbackLabel="VÉRON Paris Atelier"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="hidden sm:block absolute -bottom-6 -right-4 lg:right-8 bg-light-surface-container-lowest p-gutter-lg rounded-sm border border-light-outline-variant/50 max-w-xs">
              <span className="font-mono text-mono-sm uppercase tracking-widest text-light-primary">
                Craft Provenance
              </span>
              <p className="font-body text-body-md text-light-on-surface mt-1">
                Woven in Biella, tailored in Paris, tested in Seoul.
              </p>
            </div>
          </div>

          {/* Asymmetrical Right Manifesto & CTA */}
          <div className="lg:col-span-5 lg:pl-gutter-xl flex flex-col gap-gutter-lg">
            <span className="font-mono text-mono-sm uppercase tracking-widest text-light-primary">
              03 / Brand Manifesto
            </span>
            <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
              Garments as Living Architecture.
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              Founded on the dialogue between futuristic utility and classical French draping, VÉRON constructs genderless and tailored forms that age with grace and adapt to urban motion.
            </p>
            <div>
              <a
                href="#immersive-3d"
                onClick={scrollTo3D}
                className="inline-flex items-center gap-gutter-sm px-gutter-xl py-3.5 bg-light-surface-container-lowest text-light-on-surface border border-light-on-surface rounded-xs uppercase tracking-widest transition-colors duration-state-change hover:bg-light-on-surface hover:text-light-surface whitespace-nowrap shrink-0"
              >
                <span className="font-label text-label-lg">Discover Our Story</span>
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
