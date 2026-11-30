import type { Metadata } from 'next';
import './globals.css';

const title = 'VÉRON — Contemporary Fashion Flagship';
const description =
  'Contemporary international fashion house blending futuristic streetwear, editorial tailoring, and experimental 3D textile research.';

// Ported 1:1 from the former index.html.
export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: 'website' },
  twitter: { card: 'summary_large_image' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* Same font <link>s, in the same order, as the former index.html */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* The root layout applies to every route, so these fonts are site-wide (the
            no-page-custom-font rule targets pages/_document and misfires here). */}
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair:ital,opsz,wght@0,5..1200,400..700;1,5..1200,400..700&family=Poppins:wght@300;400;500;600&family=Red+Hat+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
        {/* display=block is intentional for the icon font: it hides raw ligature words
            (e.g. "shopping_bag") until Material Symbols has loaded. */}
        {/* eslint-disable-next-line @next/next/no-page-custom-font, @next/next/google-font-display */}
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block"
          rel="stylesheet"
        />
      </head>
      <body className="bg-light-surface text-light-on-surface font-body antialiased selection:bg-light-primary selection:text-light-on-primary">
        {/* Unstyled wrapper mirroring the former Vite mount node (body > div#root > App),
            kept so existing QA selectors (#root …) stay valid. See migration plan D6. */}
        <div id="root">{children}</div>
      </body>
    </html>
  );
}
