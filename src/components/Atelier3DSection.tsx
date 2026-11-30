'use client';

import { useState } from 'react';
import { COLLECTION_IMAGES, MATERIAL_FINISHES } from '../data/veronData';
import { ResilientImage } from './ResilientImage';

export function Atelier3DSection() {
  const [selectedFinishName, setSelectedFinishName] = useState<
    'Silk Pearl' | 'Brushed Bronze' | 'Mesh Study'
  >('Silk Pearl');
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, scale: 1 });
  const [isDragging, setIsDragging] = useState(false);

  const activeFinish =
    MATERIAL_FINISHES.find((f) => f.name === selectedFinishName) || MATERIAL_FINISHES[0];

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    const multiplier = isDragging ? 18 : 10;
    setTilt({
      rx: -y * multiplier,
      ry: x * multiplier,
      scale: isDragging ? 1.05 : 1.02,
    });
  };

  const resetTilt = () => {
    setIsDragging(false);
    setTilt({ rx: 0, ry: 0, scale: 1 });
  };

  return (
    <section
      id="immersive-3d"
      className="bg-light-surface py-gutter-xl lg:py-section border-b border-light-outline-variant/30"
    >
      <div className="max-w-[1440px] mx-auto px-gutter-lg lg:px-page-margin">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          {/* Left Interactive Controls & Spec */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <span className="font-mono text-mono-sm uppercase tracking-widest text-light-primary">
              04 / Experimental 3D Atelier
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
              Digital Fabric Sculpture
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              Explore how our liquid-silk and bonded bronze textiles behave in zero-gravity light. Move your cursor or drag across the stage to inspect surface tension and volumetric drape.
            </p>

            {/* Interactive Shader / Material Mode Selector */}
            <div className="flex flex-col gap-gutter-sm pt-gutter-sm">
              <span className="font-label text-label-sm uppercase tracking-widest text-light-on-surface-variant">
                Material Finish
              </span>
              <div className="flex flex-wrap items-center gap-gutter-sm" role="group" aria-label="3D material finish">
                {MATERIAL_FINISHES.map((finish) => {
                  const isActive = finish.name === selectedFinishName;
                  return (
                    <button
                      key={finish.name}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setSelectedFinishName(finish.name)}
                      className={`px-gutter-md py-2 rounded-full font-label text-label-sm uppercase tracking-widest transition-colors duration-state-change whitespace-nowrap shrink-0 ${
                        isActive
                          ? 'bg-light-on-surface text-light-surface'
                          : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:border-light-primary'
                      }`}
                    >
                      {finish.name}
                    </button>
                  );
                })}
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant mt-1">
                {activeFinish.weaveNote}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-gutter-md pt-gutter-md border-t border-light-outline-variant/40">
              <div>
                <span className="font-mono text-mono-sm text-light-on-surface-variant uppercase">
                  Active Shader
                </span>
                <p className="font-title text-title-md text-light-on-surface mt-1">
                  {activeFinish.name}
                </p>
              </div>
              <div>
                <span className="font-mono text-mono-sm text-light-on-surface-variant uppercase">
                  Drape Index
                </span>
                <p className="font-mono text-mono-md tabular-nums text-light-on-surface mt-1">
                  {activeFinish.drapeIndex}
                </p>
              </div>
            </div>
          </div>

          {/* Right 3D Sculpture Interactive Stage */}
          <div className="lg:col-span-7 perspective-stage">
            <div
              onPointerDown={() => setIsDragging(true)}
              onPointerUp={() => setIsDragging(false)}
              onPointerMove={handlePointerMove}
              onPointerLeave={resetTilt}
              className="tilt-surface relative rounded-sm bg-light-surface-container-low border border-light-outline-variant/40 p-gutter-lg lg:p-gutter-xl flex items-center justify-center aspect-square max-h-[560px] w-full mx-auto overflow-hidden cursor-grab active:cursor-grabbing select-none"
            >
              {/* Subtle Orbital Axis Ring */}
              <svg
                viewBox="0 0 400 400"
                fill="none"
                aria-hidden="true"
                className="absolute inset-8 w-[calc(100%-4rem)] h-[calc(100%-4rem)] text-light-outline-variant/35 pointer-events-none"
              >
                <ellipse
                  cx="200"
                  cy="200"
                  rx="185"
                  ry="62"
                  transform="rotate(-14 200 200)"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeDasharray="4 6"
                />
                <circle cx="200" cy="200" r="170" stroke="currentColor" strokeWidth="0.75" />
              </svg>

              <div
                style={{
                  transform: `rotateY(${tilt.ry}deg) rotateX(${tilt.rx}deg) scale(${tilt.scale})`,
                }}
                className="relative z-10 w-full h-full transition-transform duration-image-reveal ease-image-reveal"
              >
                <ResilientImage
                  src={COLLECTION_IMAGES.sculpture3d}
                  alt="Floating iridescent warm ivory silk and brushed bronze 3D fabric sculpture in soft studio lighting"
                  fallbackLabel={activeFinish.name}
                  className={`w-full h-full object-contain rounded-sm transition-all duration-300 ${activeFinish.filterClass}`}
                />
                <div
                  className={`absolute inset-0 rounded-sm pointer-events-none transition-all duration-300 ${activeFinish.tintOverlayClass}`}
                />
                {activeFinish.showMeshOverlay && (
                  <svg
                    viewBox="0 0 200 200"
                    fill="none"
                    aria-hidden="true"
                    className="absolute inset-0 w-full h-full pointer-events-none opacity-35 text-deep-charcoal"
                  >
                    <defs>
                      <pattern id="mesh-grid" width="16" height="16" patternUnits="userSpaceOnUse">
                        <path d="M 16 0 L 0 0 0 16" fill="none" stroke="currentColor" strokeWidth="0.5" />
                      </pattern>
                    </defs>
                    <rect width="200" height="200" fill="url(#mesh-grid)" />
                  </svg>
                )}
              </div>

              <div className="absolute top-gutter-lg left-gutter-lg right-gutter-lg z-20 flex items-center justify-between pointer-events-none">
                <span className="px-3 py-1.5 rounded-full bg-light-surface-container-lowest/90 border border-light-outline-variant/50 font-mono text-mono-sm text-light-on-surface">
                  DRAG TO ORBIT · 360°
                </span>
                <span className="px-3 py-1.5 rounded-full bg-light-surface-container-lowest/90 border border-light-outline-variant/50 font-mono text-mono-sm text-light-primary">
                  {activeFinish.tensileRating}
                </span>
              </div>

              <div className="absolute bottom-gutter-lg left-gutter-lg right-gutter-lg z-20 flex items-center justify-between pointer-events-none">
                <span className="px-3 py-1.5 rounded-full bg-light-surface-container-lowest/90 border border-light-outline-variant/50 font-mono text-mono-sm text-light-on-surface-variant">
                  SOFT STUDIO HDRI · 5400K
                </span>
                <span className="px-3 py-1.5 rounded-full bg-light-surface-container-lowest/90 border border-light-outline-variant/50 font-mono text-mono-sm text-light-on-surface">
                  {activeFinish.name}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
