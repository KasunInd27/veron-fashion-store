# VÉRON 2.0 — Development Roadmap

| | |
|---|---|
| **Document ID** | RMAP-V2-00 |
| **Version** | 0.2 (Revised phase order confirmed by owner 2026-12-02; Phase 2 design stays ahead of the Phase 5 foundation) |
| **Date** | 2026-12-02 |
| **Phase 0 deliverables** | 9 Complete development roadmap · 17 Proposed next steps |

Every phase ends with a **review gate**: deliverables are presented, nothing proceeds without owner approval, and nothing is committed or pushed without explicit permission.

## 1. Changes to the proposed phase order (and why)

| Change | Reason |
|---|---|
| **Phase 5 now contains the "walking skeleton" (Foundation) and two spikes** | Storefront work (Phase 6) needs the DB, env, auth seams and CI test harness in place, or it will be built on throw-away mock data again. Try-on and PayHere carry the biggest unknowns, so they get time-boxed spikes before their specs are approved. |
| **RBAC moves forward into Phase 8 (Auth)** | Catalogue management needs admin authorisation. Phase 7 therefore delivers catalogue **read-side** (DB-backed PLP/PDP/search with seeded data), and admin **write-side** CRUD moves to Phase 11. |
| **Phase 6 storefront is built on real (seeded) data, not mocks** | Avoids repeating the current demo-state architecture. |
| **Shop the Look's read-side ships in Phase 6/7; its admin moves to 11; try-on stays in 12** | The homepage needs the look block early. Try-on is independent and feature-flagged. |
| **Emails are delivered with the feature that triggers them** (8: verify/reset, 9: order confirmation, 10: payment) | Avoids a big-bang notifications phase. |

## 2. Phase plan

| # | Phase | Main deliverables | Exit gate |
|---|---|---|---|
| 0 | **Repository audit & SDD foundation** *(this phase)* | Audit, architecture direction, ADRs, SDD structure, catalogue, roadmap, risks, services, assets, testing, Git workflow | Owner approves the corrected Phase 0 docs. Owner review held 2026-12-02 (approved in principle); see the [checklist](v2-phase-00-checklist.md) §C–D |
| 1 | **Product requirements & feature catalogue** | `specs/product/prd.md` (PR-/NFR- ids, personas, journeys, policies: shipping, returns, guest checkout), final catalogue, traceability seed | PRD approved |
| 2 | **Reference analysis & VÉRON design system** | Libera.lk UX study (patterns only; no copying of assets or code), VÉRON brand direction, tokens (colour, type, spacing, grid, motion), component inventory, page layouts for home/PLP/PDP/cart/checkout/account/admin, responsive rules, homepage section order (final), asset catalogue v1.0 with generation prompts | Design spec approved, first ASSET REQUEST issued |
| 3 | **System architecture & database design** | Final module map, data model spec (all entities, constraints, indexes), state machines, caching and revalidation strategy, Drizzle conventions, seed strategy | Data model + architecture approved |
| 4 | **API contracts & security architecture** | Server Action and Route Handler contracts, authz matrix, threat model (STRIDE) for auth, checkout, PayHere, uploads and try-on; rate limits; CSP; privacy and retention (DEC-11: ≤ 24 h + delete now); Better Auth integration design (ADR-0003, accepted); **DEC-15 assessment** (narrowly scoped public access to the PayHere notify endpoint) | Contracts + security spec approved |
| 5 | **Implementation planning, test strategy & foundation** | Task breakdowns per FS; test plan; **walking skeleton**: strict TS, env schema, `next/font`, module skeleton, Neon + Drizzle + first migration, CI (tests, migration check), Vitest + Playwright harness; **time-boxed spikes**: (a) try-on feasibility (DEC-08, conditional approval): Vertex AI VTO vs eligible open-source models; licensing, quality, latency, cost, quotas, privacy, deployment; **no real-money cost without approval**; (b) PayHere sandbox notify reachability on staging (DEC-15) | Skeleton green in CI; spike reports reviewed; DEC-08 provider decision taken by owner (or try-on stays honestly unavailable) |
| 6 | **Storefront frontend** | Design-system components, header/nav/mega-menu, announcement bar, footer, homepage (hero carousel, rails, video, editorial, look block), content pages, responsive and a11y | Homepage + shell verified on staging |
| 7 | **Catalogue (read-side) & search** | Category/collection/PLP with filters and sort, PDP with gallery and zoom and variants, related products, recently viewed, search overlay + results, seed catalogue | Catalogue journeys pass E2E |
| 8 | **Authentication, RBAC & customer accounts** | Register/verify/login/Google/logout/forgot/reset, sessions, roles, account pages, addresses, wishlist persistence, Resend wiring + templates (Better Auth, ADR-0003). **DEC-04 gate:** without an approved domain, emails reach only the owner's own address; the domain evaluation (Resend and R2 requirements re-verified, annual cost) is presented for approval before production email is needed | Auth security tests + E2E pass |
| 9 | **Cart, checkout & orders** | Persistent cart, merge, shipping rates, discount codes, checkout (guest/registered), order creation with reservation, order history, confirmation email | Checkout journey E2E (without payment) |
| 10 | **PayHere sandbox integration** | Hash, redirect, notify handler, idempotency, reconciliation, return/cancel pages, payment emails, contract tests | Sandbox payments succeed/fail/cancel correctly end-to-end on staging |
| 11 | **Administration dashboard** | Admin shell, dashboard stats, products/variants/inventory/categories/collections/media, orders/payments/customers, promotions, campaigns/homepage sections, Shop the Look editor, audit log | RBAC matrix tests pass; admin E2E |
| 12 | **Virtual try-on & Shop the Look (full)** | Try-on module + chosen provider adapter(s), consent and retention, quotas, UI flow; Shop the Look hotspots and "add look" | Try-on works with real provider or is honestly disabled; privacy checks pass |
| 13 | **QA, accessibility, performance & security** | Full regression, axe + manual keyboard/screen-reader pass, Lighthouse budgets, security review (deps, headers, authz, rate limits), SEO | All gates green |
| 14 | **Staging, production & documentation** | Release checklist, env setup on Vercel production (Hobby, non-commercial demo, DEC-14), domain + email DNS **only if approved under DEC-04**, README / runbooks / architecture docs, portfolio case-study page | All release gates passed and **explicit owner approval** of the first `staging → main` promotion (DEC-01: production stays unchanged until then) |

## 3. Asset request schedule (owner supplies images and videos)

| Before phase | ASSET REQUEST batch |
|---|---|
| 6 | Hero slides 1–3 (desktop + mobile), campaign video, men/women editorial, two editorial images, collection tiles, announcement copy |
| 7 | Product photography for the seed catalogue (≥ 6 per category recommended), category banners |
| 12 | Shop the Look images, try-on garment assets, try-on demo/consenting model photos |
| 14 | OG/social images, email header assets, portfolio screenshots |

See [`v2-asset-requirements.md`](v2-asset-requirements.md).

## 4. Proposed next-step instructions (deliverable 17)

1. **Review** these Phase 0 documents (index: [`docs/README.md`](../README.md)).
2. ~~Answer the approval checklist.~~ **Done 2026-12-02.** The owner's outcomes are recorded in [`v2-phase-00-checklist.md`](v2-phase-00-checklist.md) §C. Remaining step: **owner approves the corrected Phase 0 documentation.**
3. **Decide whether to commit** the Phase 0 docs on `chore/sdd-foundation` and open a PR into `staging` (suggested message: `docs(sdd): add VÉRON 2.0 phase 0 audit, plans and SDD structure`). This needs your permission.
4. **Start Phase 1 only after step 2 is complete**, with a prompt like: *"Begin VÉRON 2.0 Phase 1 — Product Requirements. Produce `specs/product/prd.md` with PR-/NFR- ids, personas, primary journeys, store policies and the final feature catalogue, using the approved Phase 0 decisions. Planning only; stop for approval."*
5. In parallel (optional, no code): create free accounts you'll need later (Neon, Cloudflare, Resend, PayHere sandbox, Google Cloud for OAuth) **without** sharing secrets in chat. Keys go into Vercel env vars and `.env.local` only when the relevant phase begins.
