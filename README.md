# VÉRON — Contemporary Fashion Flagship

VÉRON is the storefront for a contemporary fashion house. It combines futuristic streetwear, editorial tailoring and experimental textile research. It is a single-page site built with Next.js (App Router). It includes:

- an editorial hero campaign slider
- women's, men's and new-arrival collections
- a filterable product catalogue with product detail views
- a brand story section and an interactive 3D atelier section, built with CSS 3D transforms
- trending capsules, a lookbook and a newsletter sign-up
- search, wishlist, shopping bag and a demo checkout with order history
- prices in USD, EUR and KRW

> **Demo storefront.** VÉRON has no backend, database, user accounts, payment gateway or email service. The bag, wishlist, checkout and order history run entirely in the browser using in-memory React state. They reset when the page is reloaded, and **no order is placed or charged**. The newsletter form only shows a confirmation message. Currency conversion uses fixed demo rates.

## Technology stack

| Area | Technology |
|---|---|
| Framework | [Next.js](https://nextjs.org) 16.4.6 (App Router, Turbopack) |
| UI | React 19 |
| Language | TypeScript 6.0.3 (`strict` is currently off) |
| Styling | Tailwind CSS 4 through `@tailwindcss/postcss`; design tokens live in `src/app/globals.css` |
| Fonts and icons | Google Fonts (Playfair, Poppins, Red Hat Mono) and Material Symbols |
| Linting | ESLint 9 with `eslint-config-next` 16.4.6 (Core Web Vitals and TypeScript presets) |
| CI | GitHub Actions (`.github/workflows/ci.yml`) |
| Hosting | Vercel (`vercel.json` selects the Next.js framework preset) |

## Prerequisites

- **Node.js 22** (the version CI uses; Next.js 16 needs at least 20.9)
- **npm** (comes with Node.js; the project uses `package-lock.json`)

## Local development

```bash
npm ci        # install the exact versions from package-lock.json
npm run dev   # start the dev server at http://localhost:3000
```

No environment variables are needed. `.env.example` explains how to add one when a feature needs it.

## npm scripts

| Script | What it does |
|---|---|
| `npm run dev` | Starts the Next.js dev server on port 3000. |
| `npm run build` | Builds for production, including TypeScript type checking. |
| `npm run preview` | Serves the production build on port 3000 (run `npm run build` first). |
| `npm run typecheck` | Type-checks the project with `tsc --noEmit`. |
| `npm run lint` | Runs ESLint. Any warning or error fails the run. |
| `npm run clean` | Deletes the `.next` build output. Works on Windows, macOS and Linux. |

## Project structure

```
src/
├─ app/            layout.tsx (HTML shell and metadata), page.tsx, not-found.tsx (404), globals.css, icon.svg
├─ App.tsx         storefront root: client-side state for bag, wishlist, overlays
├─ components/     page sections, drawers and modals, ResilientImage
└─ data/           veronData.ts: products, collections, copy and currency config
public/images/     approved product and editorial imagery (WebP) and CREDITS.md
docs/              architecture audit and migration plans
qa/                visual-baseline capture and integration check scripts
```

The images in `public/images/` are approved brand assets. Their licences and checksums are recorded in `public/images/CREDITS.md`. Don't re-encode, rename or replace them without approval.

## Build and deployment

1. **Continuous integration.** Every push to `main` or `staging` and every pull request into them runs the `verify` job: `npm ci`, then `npm run typecheck`, `npm run lint` and `npm run build`.
2. **Vercel.** Vercel builds the project with `next build`, and the home page is prerendered as static HTML. Pushed branches get preview deployments.
3. **Branch flow.** Work happens on feature branches. Changes go into `staging` through a pull request, then from `staging` into `main`.

To check a production build locally:

```bash
npm run build
npm run preview
```

## Quality checks

The `qa/visual-baseline/` folders hold dependency-free Node scripts that drive Chrome through the DevTools Protocol. They capture screenshots and layout data at 1440×900, 768×1024 and 375×812, and check that every image loads. They expect a running server on `http://127.0.0.1:3000` and Chrome at its default Windows install path. Earlier baseline folders are kept as read-only reference evidence. Copy a script into a new folder to run a fresh capture.

## Project status

- **Done:** migration from Vite to Next.js (phases M0–M4), merged into `staging` and deployed on Vercel.
- **In progress:** M5 frontend cleanup (dependencies, configuration, linting, documentation).
- **Planned, each approved separately:** optional improvements such as component restructuring, `next/font`, image loading, SEO extras, accessibility fixes and TypeScript `strict` mode. See [`docs/plans/nextjs-migration-plan.md`](docs/plans/nextjs-migration-plan.md).
- **Not built:** database, authentication, payments and email. Any of these would be a separate project phase.
