# VÉRON 2.0 — Decision Log

Architecture Decision Records (ADRs) capture *why* a significant technical choice was made. Open decisions (DEC-xx) are product or technical choices that wait on the owner. When a DEC is resolved, the resolution, the date and the decider are recorded here (the original options and recommendation are kept for history). If it is architectural, an ADR is written or updated.

**ADR statuses:** Proposed → Accepted → (Deprecated | Superseded by ADR-xxxx). An accepted ADR is never edited in substance. A new ADR supersedes it.
**DEC statuses:** Open · Approved · Rejected · Deferred · Conditionally approved.

Template: [`adr-template.md`](adr-template.md)

## Architecture Decision Records

| ID | Title | Status | Date |
|---|---|---|---|
| [ADR-0001](ADR-0001-modular-monolith.md) | Modular monolith on Next.js 16 App Router | Proposed — approved in principle 2026-12-02 (final with the corrected Phase 0 sign-off) | 2026-12-02 |
| [ADR-0002](ADR-0002-evolve-in-place.md) | Evolve the existing Next.js repo in place (no new app, no framework migration) | Proposed — approved in principle 2026-12-02; consequences updated for DEC-01 | 2026-12-02 |
| [ADR-0003](ADR-0003-authentication-library.md) | Authentication library: **Better Auth 1.7.x + Drizzle** | **Accepted** (owner, 2026-12-02) | 2026-12-02 |
| [ADR-0004](ADR-0004-payhere-integration.md) | PayHere Checkout: server hash, verified notify, idempotent state machine | Proposed — approved in principle; webhook reachability open (DEC-15) | 2026-12-02 |
| [ADR-0005](ADR-0005-virtual-try-on-provider.md) | Virtual try-on: provider abstraction, honest-unavailable rule, Phase 5 feasibility spike | Proposed — **conditionally approved for the Phase 5 experiment only**; provider choice pending (DEC-08) | 2026-12-02 |
| [ADR-0006](ADR-0006-media-storage.md) | Media: `public/` for static brand assets, R2 for managed and private media | Proposed — approved in principle; custom-domain delivery deferred (DEC-04) | 2026-12-02 |

Expected in later phases: data access and caching (Phase 3), search engine (Postgres FTS), rate-limiting store, email outbox, testing stack, design tokens and typography (DEC-13).

## Decision register

| ID | Question | Options considered | Phase 0 recommendation | **Owner decision** | Decided | Blocks |
|---|---|---|---|---|---|---|
| DEC-01 | Promote today's Next.js `staging` to production (`main`) now? | (a) Promote now. (b) Keep production unchanged until the v2 release. | (a) | **Rejected (b chosen).** Production stays unchanged. `main` = current production version; `staging` = VÉRON 2.0 development and integration. `staging → main` only after v2.0 passes all release gates and receives explicit owner approval. | 2026-12-02 | Phase 14 release |
| DEC-02 | Authentication library | Auth.js v5 beta / Better Auth 1.7 | Better Auth | **Approved: Better Auth 1.7.x with the Drizzle integration** (ADR-0003 accepted) | 2026-12-02 | Phase 4, 8 |
| DEC-03 | Guest checkout? | Guest allowed / account required | Guest allowed | **Approved:** guest checkout allowed, with optional account creation after checkout | 2026-12-02 | Phase 1, 9 |
| DEC-04 | Custom domain for email and R2 public media | Buy a domain / no domain | Buy one | **Deferred.** No domain purchased; development continues on existing Vercel URLs where practical. **Before** production email delivery or custom-domain public media is needed: evaluate the requirement, re-verify Resend and R2 custom-domain requirements, present the expected annual cost, and obtain explicit owner approval before any purchase. | 2026-12-02 | Gate before production email (Phase 8–10) and before public R2 media delivery (Phase 11) |
| DEC-05 | Store currency | LKR only / LKR + USD display / multi-currency | LKR only | **Approved:** LKR is the only supported store currency for v2.0 | 2026-12-02 | Phase 1, 3 |
| DEC-06 | Stock reservation | Reserve at order creation (with expiry) / decrement on payment | Reserve 30 min | **Approved:** reserve inventory for 30 minutes during payment | 2026-12-02 | Phase 3, 9 |
| DEC-07 | TypeScript `strict` | Yes / no | Yes | **Approved:** enable strict mode when implementation begins (Phase 5); no config change before then | 2026-12-02 | Phase 5 |
| DEC-08 | Virtual try-on provider | See ADR-0005 | Abstraction + Vertex VTO on trial credit + NC fallback for portfolio | **Conditionally approved: time-boxed feasibility experiment in Phase 5 only.** No permanent provider commitment. Constraints: keep the provider-agnostic architecture; evaluate Vertex AI VTO and eligible open-source alternatives; verify commercial licensing; compare quality, latency, cost, quotas, privacy and deployment; **no real-money cost without explicit approval**; never auto-switch to paid when trial credits expire; never use a non-commercial model in a commercial deployment; keep the honest-unavailable state. **Final provider decision pending review of the Phase 5 spike report.** | 2026-12-02 | Phase 12 |
| DEC-09 | Language(s) | English only / English + Sinhala/Tamil | English only | **Approved:** English only for v2.0; UI strings kept centrally structured for future i18n | 2026-12-02 | Phase 1 |
| DEC-10 | Kids and try-on | Allow / exclude | Exclude | **Approved:** try-on is unavailable for children's products and for photographs of minors | 2026-12-02 | Phase 12 |
| DEC-11 | Try-on photo retention | ≤ 24 h auto-delete + on demand / keep history | ≤ 24 h + delete now | **Approved:** try-on images automatically deleted within 24 hours, plus immediate user-initiated deletion | 2026-12-02 | Phase 4, 12 |
| DEC-12 | Re-introduce Vitest | Yes / Playwright only | Yes | **Approved:** reintroduce Vitest alongside Playwright (installed in Phase 5, with the usual dependency approval) | 2026-12-02 | Phase 5 |
| DEC-13 | Icon set and fonts | Keep current / new pairing; SVG icons | Decide in Phase 2 | **Open** until Phase 2. The design spec evaluates typography, SVG icon libraries, brand identity and visual consistency before selecting. | — | Phase 2 |
| DEC-14 | Vercel plan | Hobby / Pro or client-owned account | Hobby for portfolio | **Approved:** Vercel Hobby is acceptable for the non-commercial portfolio demonstration. Any commercial deployment must use an eligible commercial hosting plan or a client-owned account. | 2026-12-02 | Phase 14 |
| DEC-15 | Staging protection vs PayHere notify | Disable staging protection / protection bypass / separate unprotected alias | Decide in Phase 4 | **Open** until Phase 4/5. Investigate a secure, publicly reachable webhook architecture. **Prefer narrowly scoped access to the notify endpoint only**; do not disable all staging protection without a security assessment. Verification must cover signature validation, amount/currency matching, rate limiting, idempotency and event logging. | — | Phase 4/5, 10 |

## Decision history

| Date | Decision | By |
|---|---|---|
| 2026-11-30 | Approved images P01–P17 integrated; must remain byte-identical | Owner |
| 2026-11-30 | Vite → Next.js migration completed (M0–M5), merged to `staging` | Owner |
| 2026-12-02 | Premium UI transformation discarded; only Playwright infrastructure kept; old E2E tests deleted pending redesign | Owner |
| 2026-12-02 | VÉRON 2.0 SDD programme started (Phase 0) | Owner |
| 2026-12-02 | Phase 0 owner review: Phase 0 approved in principle, subject to documentation corrections. DEC-02, 03, 05, 06, 07, 09, 10, 11, 12 and 14 approved. DEC-01 rejected. DEC-04 deferred. DEC-08 conditionally approved (Phase 5 experiment only). DEC-13 and DEC-15 remain open. ADR-0003 accepted. Revised roadmap confirmed. | Owner |
