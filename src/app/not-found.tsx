import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Page Not Found — VÉRON',
};

// Server Component. Renders inside the root layout for unmatched URLs (HTTP 404, noindex).
// Uses existing design tokens only; the lockup mirrors the Navbar wordmark markup.
export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col px-gutter-lg lg:px-page-margin py-gutter-xl lg:py-section">
      <div className="flex justify-center">
        <Link
          href="/"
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
        </Link>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center text-center gap-gutter-lg max-w-prose mx-auto py-gutter-xl">
        <span className="font-mono text-mono-sm uppercase tracking-widest text-light-primary">
          Error 404
        </span>
        <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
          This piece is not in the collection.
        </h1>
        <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
          The page you&apos;re looking for may have moved or no longer exists. Return to the flagship
          to continue browsing the collection.
        </p>
        <Link
          href="/"
          className="inline-flex items-center justify-center px-gutter-xl py-3.5 bg-light-primary text-light-on-primary rounded-xs uppercase tracking-widest transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary whitespace-nowrap shrink-0"
        >
          <span className="font-label text-label-lg">Return to the Flagship</span>
        </Link>
      </div>
    </main>
  );
}
