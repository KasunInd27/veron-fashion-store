# VÉRON 2.0 — Third-Party Services & Free-Tier Comparison

| | |
|---|---|
| **Document ID** | SVC-V2-00 |
| **Version** | 0.1 |
| **Date researched** | 2026-12-02 |
| **Phase 0 deliverable** | 12 Third-party service / free-tier comparison |

> **Free tiers change often.** Figures come from vendor pages and search results on 2026-12-02. Some sources disagreed; those cases are marked ⚠ *verify*. Re-check each service's pricing page when its phase starts, and record the checked date in the relevant spec. No paid service will be integrated without your explicit approval.

## 1. Summary

| Service | Use | Free tier usable? | Card/payment needed? | Main restriction |
|---|---|---|---|---|
| Vercel Hobby | Hosting, CI previews, cron | Yes | No | **Non-commercial personal use only** |
| Neon Free | PostgreSQL | Yes | No | Compute auto-suspends; storage cap |
| Cloudflare R2 | Media + try-on storage | Yes | ⚠ Cloudflare has required a payment method on file to enable R2; verify | 10 GB; public prod URL needs a custom domain |
| Resend Free | Transactional email | Yes | No | 100/day, 3,000/month; **needs your own verified domain** |
| GitHub Actions | CI | Yes (public repo) | No | Public repos: standard runners free |
| Google OAuth | Social login | Yes | No | Consent-screen setup; "Testing" mode limits users |
| PayHere Sandbox | Payment testing | Yes | No | Simulated only; public notify URL; per-domain secret |
| Try-on provider | AI try-on | **No production-grade free option** | Yes (all managed options) | See ADR-0005. Phase 5 spike only (DEC-08 conditional); no real-money cost without approval |
| Domain name | Email + R2 custom domain | **No** | Yes (~USD 10–15/yr, estimate) | **Deferred (DEC-04, 2026-12-02).** Not purchased. Re-verify Resend/R2 requirements and present the annual cost for approval before production email or public R2 media is needed. |

## 2. Details

### 2.1 Vercel — Hobby
1. **Free:** yes, $0.
2. **Limits (verify current):** ~1 M function invocations per month on the current fair-use page; ~100 GB fast data transfer; limited image optimisation quota; cron jobs limited on Hobby (historically daily granularity, ⚠ verify); function max duration limited (⚠ verify for Fluid compute).
3. **Restrictions:** "Hobby teams are restricted to non-commercial personal use only". Exceeding limits can pause features for up to 30 days. Preview deployments are protected by Vercel Authentication by default (staging is currently protected).
4. **Payment:** none.
5. **Future cost:** Pro ≈ USD 20 per user per month plus usage.
6. **Alternatives:** Netlify Free, Cloudflare Workers/Pages (OpenNext adapter), self-hosted Node on a VPS.

### 2.2 Neon — Free
1. **Free:** yes, $0.
2. **Limits:** current pages show **100 CU-hours per project per month**, autoscaling up to 2 CU, auto-suspend after 5 min idle (can't be disabled), **storage ⚠ 0.5 GB vs 1 GB per project depending on source; verify**, ~5 GB public egress, 10 branches per project (useful for preview and test DBs).
3. **Restrictions:** cold start after suspend; limited history and PITR window.
4. **Payment:** none.
5. **Future cost:** Launch plan pay-as-you-go (~USD 0.106/CU-hour, ~USD 0.35/GB-month).
6. **Alternatives:** Supabase Free (pauses after inactivity), Vercel Postgres (Neon-backed), local Docker Postgres for development.

### 2.3 Cloudflare R2
1. **Free:** yes, a monthly allowance.
2. **Limits:** 10 GB-month Standard storage, 1 M Class A (writes/lists), 10 M Class B (reads) per month; **egress free**. Infrequent Access is not in the free tier.
3. **Restrictions:** the `r2.dev` public URL is rate-limited and meant for development. Production public access uses a custom domain whose DNS is on Cloudflare. Lifecycle rules have day granularity.
4. **Payment:** ⚠ verify whether a payment method is required to activate R2 on your account.
5. **Future cost:** USD 0.015/GB-month, USD 4.50 per M Class A, USD 0.36 per M Class B.
6. **Alternatives:** Vercel Blob (Hobby allowance), Supabase Storage, Cloudinary Free (includes transformations), UploadThing.

### 2.4 Resend — Free
1. **Free:** yes, $0.
2. **Limits:** **100 emails/day, 3,000/month**, 3 verified domains (⚠ older sources say 1), ~30-day log retention; rate-limited API.
3. **Restrictions:** without a verified domain you can send only from the shared test sender, and only to your own account address, so real customer emails require **DNS control of a domain** (SPF/DKIM records). A `*.vercel.app` hostname can't be verified.
4. **Payment:** none.
5. **Future cost:** Pro ≈ USD 20/month (50k emails).
6. **Alternatives:** Brevo Free (300/day), Amazon SES (very cheap, requires AWS account + sandbox exit), Mailtrap for development testing, Gmail SMTP via Nodemailer for demo only.

**Domain configuration required (Phase 8):** add the domain in Resend; add the SPF (TXT), DKIM (TXT/CNAME) and optional return-path MX records it gives; add a DMARC TXT record (`p=none` to start); use a subdomain such as `mail.<domain>` for sending.

### 2.5 GitHub Actions
1. **Free:** yes. The repository is **public**, so standard GitHub-hosted runners are free. Private repos get a monthly minute quota on GitHub Free.
2. **Limits:** concurrency and job time limits (6 h per job).
3. **Restrictions:** secrets aren't available to PRs from forks.
4. **Payment:** none.
5. **Future cost:** only if the repo becomes private and exceeds the quota.
6. **Alternatives:** Vercel build checks only; GitLab CI.

### 2.6 Google OAuth (Google Cloud Console)
1. **Free:** yes.
2. **Limits:** while the consent screen is in "Testing", only listed test users (up to 100) can sign in and refresh tokens expire after 7 days. Publishing with basic scopes (`openid email profile`) is possible; showing a logo or brand requires brand verification.
3. **Restrictions:** authorised redirect URIs must be exact, so each environment (local, staging alias, production) is registered. Arbitrary preview URLs can't be used.
4. **Payment:** none.
5. **Future cost:** none.
6. **Alternatives:** GitHub OAuth, Apple (paid developer account).

### 2.7 PayHere — Sandbox
1. **Free:** yes, a separate sandbox account at sandbox.payhere.lk.
2. **Limits:** simulated payments only. Test cards are listed in PayHere docs (e.g. a specific Visa number for success). The Retrieval API allows 20 requests per 10 s.
3. **Restrictions:** `notify_url` must be **publicly reachable** (not localhost). The merchant secret is **per registered domain or app**, with approval taking up to 24 h. A sandbox account can't be converted to live; live needs a separate business application.
4. **Payment:** none for sandbox.
5. **Future cost (live):** per-transaction fees and onboarding as a registered business. Out of scope for v2.0.
6. **Alternatives (LK):** WebXPay, Genie Business, Stripe (not available to Sri Lankan merchants directly).

### 2.8 AI virtual try-on (see ADR-0005)
| Option | Free? | Cost | Commercial use |
|---|---|---|---|
| Google Vertex AI Virtual Try-On | GCP trial credit only | ~USD 0.06/image | Yes |
| FASHN API | No API free credits | ≥ USD 7.50 minimum; ~USD 0.15/image | Yes |
| Kolors/Kling via fal.ai or PiAPI | No | ~USD 0.07/image | Yes (via reseller) |
| IDM-VTON / CatVTON on HF Spaces | Yes (ZeroGPU quotas) | Free; unreliable | **No (CC BY-NC-SA 4.0)** |
| Gemini image models | Free-tier image quota reported as 0 | Paid tier | Yes |

### 2.9 Supporting libraries and services (free / open source)
Drizzle ORM + Kit (Apache-2.0), `@node-rs/argon2` (MIT), Zod (MIT), React Email (MIT), Embla Carousel (MIT), Playwright (Apache-2.0), Vitest (MIT), axe-core (MPL-2.0). Rate limiting: Postgres-backed buckets (no extra service) or Upstash Redis Free (⚠ verify current quota). Analytics: Vercel Web Analytics on Hobby (⚠ verify event limits).

## 3. Sources (checked 2026-12-02)
- Vercel: https://vercel.com/docs/limits/fair-use-guidelines , https://vercel.com/docs/plans/hobby
- Neon: https://neon.com/pricing , https://neon.com/docs/introduction/plans
- Cloudflare R2: https://developers.cloudflare.com/r2/pricing/
- Resend: https://resend.com/pricing , https://resend.com/docs/knowledge-base/account-quotas-and-limits
- PayHere: https://support.payhere.lk/api-&-mobile-sdk/checkout-api , https://support.payhere.lk/sandbox-and-testing , https://support.payhere.lk/api-&-mobile-sdk/retrieval-api
- Auth.js / Better Auth: https://github.com/nextauthjs/next-auth/discussions/13252 ; npm registry (`npm view`) on 2026-12-02
- Vertex AI pricing: https://cloud.google.com/vertex-ai/generative-ai/pricing ; release notes https://docs.cloud.google.com/vertex-ai/generative-ai/docs/release-notes
- FASHN: https://help.fashn.ai/plans-and-pricing/api-pricing
- fal.ai Kolors try-on: https://fal.ai/models/fal-ai/kling/v1-5/kolors-virtual-try-on
- Gemini rate limits: https://ai.google.dev/gemini-api/docs/rate-limits
- Open VTON licences: https://fashn.ai/blog/comparing-the-top-4-open-source-virtual-try-on-viton-models
