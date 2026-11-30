'use client';

import { useEffect, useRef, useState } from 'react';
import { HERO_SLIDES } from '../data/veronData';
import { ResilientImage } from './ResilientImage';

export function HeroCampaign() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [displayedSlide, setDisplayedSlide] = useState(0);
  const [copyOut, setCopyOut] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [ringTilt, setRingTilt] = useState({ rx: 0, ry: 0 });
  const copyTimerRef = useRef<number | null>(null);

  const goToSlide = (nextIdx: number) => {
    const target = (nextIdx + HERO_SLIDES.length) % HERO_SLIDES.length;
    setCurrentSlide(target);
    setCopyOut(true);
    if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => {
      setDisplayedSlide(target);
      setCopyOut(false);
    }, 180);
  };

  useEffect(() => {
    if (isPaused || isHovered) return;
    const interval = window.setInterval(() => {
      setCurrentSlide((prev) => {
        const next = (prev + 1) % HERO_SLIDES.length;
        setCopyOut(true);
        if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
        copyTimerRef.current = window.setTimeout(() => {
          setDisplayedSlide(next);
          setCopyOut(false);
        }, 180);
        return next;
      });
    }, 5500);

    return () => window.clearInterval(interval);
  }, [isPaused, isHovered]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const activeCopy = HERO_SLIDES[displayedSlide];

  const handleStageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setRingTilt({ rx: -y * 24, ry: x * 24 });
  };

  const scrollToSection = (href: string) => {
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      aria-label="VÉRON Fashion Campaign"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative w-full bg-light-surface overflow-hidden border-b border-light-outline-variant/30"
    >
      <div className="max-w-[1440px] mx-auto px-gutter-lg lg:px-page-margin pt-gutter-xl pb-gutter-xl lg:pt-gutter-xl lg:pb-section flex flex-col gap-gutter-lg">
        {/* Editorial Campaign Header Band */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-end">
          <div
            className={`hero-copy-transition lg:col-span-7 flex flex-col gap-gutter-sm ${
              copyOut ? 'hero-copy-out' : ''
            }`}
          >
            <div className="flex flex-wrap items-center gap-gutter-md">
              <span className="font-mono text-mono-md uppercase tracking-widest text-light-primary tabular-nums">
                {activeCopy.index}
              </span>
              <span className="h-px w-8 bg-light-outline-variant" />
              <span className="font-label text-label-sm uppercase tracking-widest text-light-on-surface-variant">
                {activeCopy.meta}
              </span>
            </div>
            <h1 className="font-display text-display-xl-mobile lg:text-display-xl text-light-on-surface text-balance">
              {activeCopy.title}
            </h1>
          </div>

          <div
            className={`hero-copy-transition lg:col-span-5 flex flex-col gap-gutter-lg lg:items-end lg:text-right ${
              copyOut ? 'hero-copy-out' : ''
            }`}
          >
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-md text-pretty">
              {activeCopy.desc}
            </p>
            <div className="flex flex-wrap items-center gap-gutter-md">
              <a
                href={activeCopy.primaryHref}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(activeCopy.primaryHref);
                }}
                className="inline-flex items-center justify-center px-gutter-xl py-3.5 bg-light-primary text-light-on-primary rounded-xs uppercase tracking-widest transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary whitespace-nowrap shrink-0"
              >
                <span className="font-label text-label-lg">{activeCopy.primaryText}</span>
              </a>
              <a
                href={activeCopy.secondaryHref}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(activeCopy.secondaryHref);
                }}
                className="inline-flex items-center justify-center px-gutter-xl py-3.5 bg-light-surface-container-lowest text-light-on-surface border border-light-on-surface rounded-xs uppercase tracking-widest transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-highest focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-on-surface whitespace-nowrap shrink-0"
              >
                <span className="font-label text-label-lg">{activeCopy.secondaryText}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Dominant Multi-Slide Campaign Frame */}
        <div
          onMouseMove={handleStageMouseMove}
          onMouseLeave={() => setRingTilt({ rx: 0, ry: 0 })}
          className="relative rounded-sm overflow-hidden bg-light-surface-container-highest border border-light-outline-variant/40"
        >
          <div className="relative aspect-[4/5] sm:aspect-[16/10] lg:aspect-[16/9] w-full overflow-hidden">
            {HERO_SLIDES.map((slide, idx) => (
              <div
                key={slide.id}
                className={`hero-slide-layer absolute inset-0 w-full h-full ${
                  idx === currentSlide ? 'hero-slide-active' : 'hero-slide-inactive'
                }`}
              >
                <ResilientImage
                  src={slide.image}
                  alt={slide.alt}
                  fallbackLabel={slide.meta}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            ))}

            {/* Subtle Interactive 3D Orbital Sculpture Element */}
            <div className="hidden md:flex absolute top-gutter-lg right-gutter-lg z-20 items-center gap-gutter-sm px-gutter-md py-2 bg-light-surface/85 backdrop-blur-md border border-light-outline-variant/50 rounded-full perspective-stage pointer-events-none">
              <svg
                width="26"
                height="26"
                viewBox="0 0 32 32"
                fill="none"
                aria-hidden="true"
                style={{
                  transform: `rotateY(${ringTilt.ry}deg) rotateX(${ringTilt.rx}deg)`,
                }}
                className="text-light-primary tilt-surface"
              >
                <ellipse
                  cx="16"
                  cy="16"
                  rx="13"
                  ry="5.5"
                  transform="rotate(-24 16 16)"
                  stroke="currentColor"
                  strokeWidth="1.25"
                />
                <ellipse
                  cx="16"
                  cy="16"
                  rx="13"
                  ry="5.5"
                  transform="rotate(36 16 16)"
                  stroke="currentColor"
                  strokeWidth="1.25"
                />
                <circle cx="16" cy="16" r="2.5" fill="currentColor" />
              </svg>
              <div className="flex flex-col">
                <span className="font-mono text-mono-sm uppercase tracking-widest text-light-on-surface">
                  {activeCopy.ringLabel}
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant">
                  Paris · Seoul · Milan
                </span>
              </div>
            </div>

            {/* Auto-Advance Progress Indicator */}
            <div className="absolute inset-x-0 bottom-0 h-1 bg-light-surface-container-highest/60 z-20">
              <div
                style={{
                  width: `${((currentSlide + 1) / HERO_SLIDES.length) * 100}%`,
                }}
                className="h-full bg-light-primary transition-all duration-state-change"
              />
            </div>
          </div>
        </div>

        {/* Editorial Campaign Controls Bar */}
        <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-xs">
          <div className="flex items-center gap-gutter-sm sm:gap-gutter-lg" role="tablist" aria-label="Campaign slides">
            {HERO_SLIDES.map((slide, idx) => {
              const active = idx === currentSlide;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => goToSlide(idx)}
                  className={`flex items-center gap-gutter-xs pb-1 border-b-2 transition-colors duration-state-change whitespace-nowrap shrink-0 ${
                    active
                      ? 'border-light-primary text-light-on-surface'
                      : 'border-transparent text-light-on-surface-variant hover:text-light-on-surface'
                  }`}
                >
                  <span className="font-mono text-mono-sm tabular-nums">
                    0{idx + 1}
                  </span>
                  <span className="hidden sm:inline font-label text-label-sm uppercase tracking-widest">
                    {slide.tabLabel}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-gutter-sm">
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              aria-label={isPaused ? 'Resume campaign slideshow' : 'Pause campaign slideshow'}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant/60 text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              <span className="material-symbols-outlined text-[16px]">
                {isPaused ? 'play_arrow' : 'pause'}
              </span>
              <span className="font-mono text-mono-sm uppercase">
                {isPaused ? 'Paused' : 'Auto'}
              </span>
            </button>
            <button
              type="button"
              onClick={() => goToSlide(currentSlide - 1)}
              aria-label="Previous campaign slide"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-lowest border border-light-outline-variant/60 text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-[18px]">chevron_left</span>
            </button>
            <button
              type="button"
              onClick={() => goToSlide(currentSlide + 1)}
              aria-label="Next campaign slide"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-lowest border border-light-outline-variant/60 text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-[18px]">chevron_right</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
