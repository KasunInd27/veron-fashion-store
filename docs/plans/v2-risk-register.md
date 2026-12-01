# VÉRON 2.0 — Risk Register

| | |
|---|---|
| **Document ID** | RISK-V2-00 |
| **Version** | 0.2 (owner decisions of 2026-12-02 applied: RISK-01, 03, 04, 07, 10, 19) |
| **Date** | 2026-12-02 |
| **Phase 0 deliverable** | 11 Risk register |

Scale: Likelihood (L) and Impact (I) from 1 (low) to 5 (high). Score = L × I. Review at every phase gate.

| ID | Risk | L | I | Score | Mitigation | Owner / phase |
|---|---|---|---|---|---|---|
| RISK-01 | **No free, commercially licensed, production-quality try-on API.** The signature feature may cost money or be unavailable. | 5 | 4 | **20** | Provider abstraction; time-boxed Phase 5 feasibility spike (DEC-08 conditionally approved 2026-12-02); no real-money cost without approval; no automatic paid switch after trial credit; NC models never in commercial deployment; honest "unavailable" state (ADR-0005) | DEC-08 decision after spike review / P5, P12 |
| RISK-02 | Try-on privacy: user photos are biometric-adjacent personal data; risk of minors' photos, misuse, retention leaks | 3 | 5 | **15** | Consent, sign-in, adult only (DEC-10), EXIF strip, private bucket, presigned short-lived reads, ≤ 24 h lifecycle delete, delete-now, no training use, privacy notice | P4, P12 |
| RISK-03 | **PayHere notify can't reach staging.** Vercel Deployment Protection on staging returns a login wall; localhost is not allowed; per-domain merchant secret | 5 | 4 | **20** | DEC-15 open until Phase 4/5: security assessment of **narrowly scoped** public access to the notify endpoint only (not disabling all staging protection); verify signature, amount/currency, rate limit, idempotency, event log; tunnel for local; register the domain in the PayHere sandbox; Phase 5 spike | P4, P5, P10 |
| RISK-04 | Auth library maturity. Originally Auth.js v5 beta (maintenance-only). **Reduced 2026-12-02: Better Auth 1.7.x approved (DEC-02).** Residual risk is integration with Next 16 `proxy.ts` and library churn. | 2 | 4 | 8 | ADR-0003 accepted; pin the exact version; identity module seam; security tests | P4, P8 |
| RISK-05 | Payment state bugs (double processing, trusting the redirect, amount tampering) | 3 | 5 | **15** | Signature + amount/currency check, idempotency keys, forward-only state machine, transactions, contract tests, reconciliation | P10 |
| RISK-06 | **Free-tier limits exceeded or changed** (Vercel image optimisation, bandwidth, Neon compute/storage, Resend 100 a day) | 3 | 3 | 9 | Generate derivatives at upload; video on R2; caching; email guard; usage monitoring checklist; documented upgrade paths | P5, P13 |
| RISK-07 | **Domain required.** Resend can't email arbitrary customers without a verified domain; the R2 production public URL needs a custom domain | 4 | 3 | 12 | **DEC-04 deferred (2026-12-02):** no domain; develop on Vercel URLs; emails go only to the owner's verified address. **Gate:** before production email or public R2 media is needed, re-verify Resend and R2 requirements, present the annual cost, and get explicit approval | DEC-04 gate / P8–P11 |
| RISK-08 | Scope too large for one developer → incomplete features or quality drop | 4 | 4 | **16** | MoSCoW, phase gates, vertical slices, defer "Could" items, keep the release candidate shippable after every phase | All |
| RISK-09 | Licence and IP: copying the reference site's assets or copy; AI-generated imagery resembling real people or brands; NC-licensed models used commercially | 3 | 4 | 12 | Reference patterns only; original assets with provenance in CREDITS.md; prompt rules (no real people or brand marks); NC fallback disabled for commercial use | P2, P12 |
| RISK-10 | Vercel Hobby is **non-commercial only.** Showing it to clients as a live shop or taking real orders breaches the terms | 3 | 3 | 9 | **DEC-14 approved:** Hobby only for the non-commercial portfolio demo; label as a demo store; sandbox payments only; an eligible commercial plan or a client-owned account for any commercial deployment | P14 |
| RISK-11 | Serverless time limits for long jobs (try-on generation, image derivatives) | 3 | 3 | 9 | Async jobs + polling; provider-side async; small derivative sets; verify current function duration limits in Phase 5 | P5, P12 |
| RISK-12 | Neon cold starts (compute suspends after ~5 min idle) slow the first request | 4 | 2 | 8 | Serverless driver, caching of catalogue reads, skeleton/loading states, accept for a demo | P3, P7 |
| RISK-13 | Breaking protected assets or baseline evidence (approved images must stay byte-identical; QA folders read-only) | 2 | 4 | 8 | SHA-256 check before and after any asset-touching task; CI check optional; never re-encode in place | All |
| RISK-14 | Dependency churn: TS 6/7 split, Drizzle 1.0 beta, Next canary features, Tailwind updates | 3 | 3 | 9 | Pin exact versions; upgrade deliberately per PR; avoid beta lines (except auth if chosen) | All |
| RISK-15 | Asset production delays (AI-generated campaign imagery and video by the owner) block UI phases | 3 | 3 | 9 | ASSET REQUEST issued one phase ahead; clearly marked placeholders allowed with approval | P2, P6 |
| RISK-16 | Accessibility regressions from carousel, mega-menu, drawers, zoom | 3 | 3 | 9 | WAI-ARIA APG patterns, axe in E2E, manual keyboard pass per feature | P6–P13 |
| RISK-17 | Inventory oversell (concurrent checkouts) | 2 | 4 | 8 | Reservation with row locking or conditional update; expiry release; tests with concurrency | P9 |
| RISK-18 | Secrets leakage (merchant secret, R2 keys, OAuth secret) through client bundles or commits | 2 | 5 | 10 | `server-only`, env schema, no `NEXT_PUBLIC_` secrets, `.env*` git-ignored, secret scanning in CI | P5 |
| RISK-19 | Production still serves the original Vite build until the v2.0 release | 5 | 2 | 10 | **Accepted by owner (DEC-01 rejected promotion, 2026-12-02).** Production stays unchanged; link the staging/preview for portfolio reviewers as needed; promote only at the v2.0 release after the gates pass | Owner / P14 |
| RISK-20 | Email deliverability (spam folder) on a new domain | 3 | 2 | 6 | SPF, DKIM, DMARC via Resend DNS; plain-text alternates; low volume | P8 |
