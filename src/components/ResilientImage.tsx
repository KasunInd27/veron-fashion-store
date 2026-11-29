import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-light-surface-container to-light-surface-container-highest text-light-on-surface-variant p-6 text-center ${className}`}
      >
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="text-light-primary/60 mb-3"
        >
          <path d="M4 5L12 19L20 5" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="12" cy="9" r="2.5" stroke="currentColor" strokeWidth="1.25" />
        </svg>
        <span className="font-mono text-mono-sm uppercase tracking-widest text-light-on-surface-variant">
          {fallbackLabel || 'VÉRON Editorial'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
