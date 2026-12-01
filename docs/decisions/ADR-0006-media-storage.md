# ADR-0006 — Media storage and delivery

- **Status:** Proposed — approved in principle by owner on 2026-12-02; custom-domain public delivery deferred (DEC-04)
- **Date:** 2026-12-02
- **Traces to:** Brief §6 (Cloudflare R2), RISK-06, RISK-07

## Context
- Approved brand photography (24 WebP files) already lives in `public/images/` and must remain byte-identical.
- The admin must upload product, campaign and look media at runtime, so `public/` can't hold it. Try-on photos are personal data and must be private and short-lived.
- R2 free allowance (per month): 10 GB-month Standard storage, 1 M Class A ops, 10 M Class B ops, free egress. The `r2.dev` public URL is rate-limited and intended for development. Production public access needs a **custom domain on Cloudflare** (links to DEC-04).
- Vercel image optimisation on Hobby has a monthly quota. Exact current figures must be verified at Phase 5, so heavy reliance on `next/image` optimisation of many remote images is a quota risk.
- The campaign video (hero and editorial) is the heaviest asset. Serving it from R2 avoids Vercel bandwidth.

## Decision
| Media | Location | Delivery |
|---|---|---|
| Static brand assets (logo, approved photography, launch campaign media) | `public/` (git, versioned) | Vercel static/CDN; `next/image` for local files |
| Admin-managed catalogue and campaign media | R2 bucket `veron-media` (public read via custom domain) | Responsive derivatives (e.g. 480/828/1200/1920 WebP or AVIF) generated **at upload**; `next/image` with a custom loader or plain `<img srcset>` |
| Video | R2 `veron-media`, H.264 MP4 (+ optional WebM) with a poster image | `<video muted playsinline loop preload="none|metadata">` |
| Try-on uploads and results | R2 bucket `veron-tryon-private` | Presigned GET (≤ 5 min); lifecycle delete ≤ 1 day |

Uploads use presigned PUT URLs, issued only after server-side checks (auth role, MIME allow-list, max bytes). A server-side confirmation step then records a `MediaAsset` after verifying the object.

## Consequences
**Custom domain deferred (DEC-04, owner, 2026-12-02).** No domain has been purchased. Until one is approved:
- development and staging use the existing Vercel URLs;
- static media is served from `public/`;
- R2 is used for private objects (presigned access) and development only, because the rate-limited `r2.dev` URL is not for production traffic.

Before public R2 media delivery is needed (expected Phase 11), the following must happen:
- re-verify R2 custom-domain requirements;
- present the expected annual domain cost;
- get explicit owner approval;
- or keep production media in `public/` or presigned delivery as the fallback.

Derivative generation needs an image library (e.g. `sharp`) in a server route. Its availability and size on Vercel are to be verified in the Phase 5 spike.
