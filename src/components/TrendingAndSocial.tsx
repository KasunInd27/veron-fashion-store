'use client';

import { useState } from 'react';
import {
  CapsuleSlug,
  SOCIAL_LOOKS,
  SocialLook,
  TRENDING_CAPSULES,
} from '../data/veronData';
import { ResilientImage } from './ResilientImage';

interface TrendingAndSocialProps {
  onSelectCapsule: (capsule: CapsuleSlug) => void;
  onOpenLook: (look: SocialLook) => void;
}

export function TrendingAndSocial({
  onSelectCapsule,
  onOpenLook,
}: TrendingAndSocialProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleCapsuleClick = (e: React.MouseEvent, slug: CapsuleSlug) => {
    e.preventDefault();
    onSelectCapsule(slug);
    const el = document.getElementById('featured');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <>
      {/* 6. Trending Collections */}
      <section
        id="trending"
        className="max-w-[1440px] mx-auto px-gutter-lg lg:px-page-margin py-gutter-xl lg:py-section"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md mb-gutter-xl">
          <div>
            <span className="font-mono text-mono-sm uppercase tracking-widest text-light-primary">
              05 / Trending Capsules
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface mt-gutter-xs">
              Trending Collections
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl items-stretch">
          {TRENDING_CAPSULES.map((capsule) => (
            <a
              key={capsule.id}
              href="#featured"
              onClick={(e) => handleCapsuleClick(e, capsule.id)}
              className="group flex flex-col justify-between p-gutter-xl bg-light-surface-container-lowest border border-light-outline-variant/40 rounded-sm hover:border-light-primary transition-colors duration-state-change"
            >
              <div>
                <span className="font-mono text-mono-sm uppercase tracking-widest text-light-primary">
                  {capsule.label}
                </span>
                <h3 className="font-headline text-headline-md text-light-on-surface mt-gutter-sm">
                  {capsule.title}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant mt-gutter-sm text-pretty">
                  {capsule.desc}
                </p>
              </div>
              <span className="mt-gutter-lg inline-flex items-center gap-gutter-xs font-label text-label-sm uppercase tracking-widest text-light-on-surface group-hover:text-light-primary">
                {capsule.countText}{' '}
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* 7. Instagram / Social Media Gallery */}
      <section className="bg-light-surface-container-low py-gutter-xl lg:py-section border-t border-light-outline-variant/30">
        <div className="max-w-[1440px] mx-auto px-gutter-lg lg:px-page-margin">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md mb-gutter-xl">
            <div>
              <span className="font-mono text-mono-sm uppercase tracking-widest text-light-primary">
                @VERON.ATELIER
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface mt-gutter-xs">
                Seen in Motion
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onOpenLook(SOCIAL_LOOKS[0])}
              className="inline-flex items-center gap-gutter-xs font-label text-label-lg uppercase tracking-widest text-light-on-surface hover:text-light-primary transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              Follow @veron.atelier
              <span className="material-symbols-outlined text-[18px]">north_east</span>
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-md lg:gap-gutter-lg">
            {SOCIAL_LOOKS.map((look) => (
              <button
                key={look.id}
                type="button"
                onClick={() => onOpenLook(look)}
                aria-label={`Inspect ${look.caption}`}
                className="group relative aspect-square overflow-hidden rounded-sm bg-light-surface-container-highest text-left"
              >
                <ResilientImage
                  src={look.image}
                  alt={look.alt}
                  fallbackLabel={look.location}
                  className="w-full h-full object-cover transition-transform duration-image-reveal ease-image-reveal group-hover:scale-[1.04]"
                />
                <div className="absolute inset-x-0 bottom-0 p-gutter-md bg-gradient-to-t from-deep-charcoal/75 via-deep-charcoal/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-state-change">
                  <span className="font-mono text-mono-sm text-pure-white uppercase tracking-widest">
                    {look.location}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Newsletter Subscription */}
      <section className="bg-light-surface-container-lowest py-gutter-xl lg:py-section border-y border-light-outline-variant/40">
        <div className="max-w-3xl mx-auto px-gutter-lg text-center flex flex-col items-center gap-gutter-lg">
          <span className="font-mono text-mono-sm uppercase tracking-widest text-light-primary">
            Private Dispatch
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
            Receive early access to Edition 05 &amp; private showroom previews.
          </h2>
          <form
            onSubmit={handleNewsletterSubmit}
            className="w-full max-w-lg flex flex-col sm:flex-row items-stretch gap-gutter-sm"
          >
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="flex-1 px-gutter-md py-3.5 bg-light-surface border border-light-outline-variant rounded-xs font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center px-gutter-xl py-3.5 bg-light-primary text-light-on-primary rounded-xs uppercase tracking-widest transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary whitespace-nowrap shrink-0"
            >
              <span className="font-label text-label-lg">Subscribe</span>
            </button>
          </form>
          {subscribed && (
            <p role="status" className="font-body text-body-md text-light-primary">
              Thank you. You are registered for private VÉRON dispatches.
            </p>
          )}
        </div>
      </section>
    </>
  );
}
