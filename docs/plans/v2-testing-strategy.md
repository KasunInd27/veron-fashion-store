# VÉRON 2.0 — Testing Strategy (Proposal)

| | |
|---|---|
| **Document ID** | TEST-V2-00 |
| **Version** | 0.1 (finalised as the Phase 5 test plan) |
| **Date** | 2026-12-02 |
| **Phase 0 deliverable** | 14 Testing strategy proposal |

## 1. Principles
- **Traceable:** every acceptance criterion (AC) has at least one test case (TC), and test titles carry the `TC-` id.
- **Risk-weighted:** payment, auth, RBAC, pricing and inventory get the deepest coverage. Presentational components get the lightest.
- **Test the right layer:** pure domain logic is covered by unit tests, DB and service behaviour by integration tests, and user journeys by E2E. Avoid E2E for logic that a unit test can prove.
- **Deterministic:** no real third-party calls in CI. PayHere, Resend, R2 and try-on providers are faked at the adapter boundary, with contract fixtures.

## 2. Test pyramid and tooling

| Level | Scope | Tool | Where it runs |
|---|---|---|---|
| Static | Types (strict), lint, import boundaries, formatting | `tsc`, ESLint (+ restricted-imports rules) | CI every push/PR (exists today) |
| Unit | Domain logic: price/discount/shipping calculation, order and payment state machines, PayHere hash and `md5sig` functions, validators (Zod), slug/SKU rules | **Vitest**, alongside Playwright (DEC-12 approved 2026-12-02; installed in Phase 5 with the usual dependency approval) | CI |
| Integration | Application services against a real Postgres: checkout + reservation, notify idempotency, cart merge, authz checks, migrations apply cleanly | Vitest + **ephemeral Postgres** (Neon branch per CI run, or a Postgres service container in GitHub Actions; decide in Phase 5) | CI |
| Contract | PayHere notify payloads (valid, invalid signature, wrong amount, duplicate, out-of-order), try-on provider adapter responses, Resend send payloads | Vitest with fixtures | CI |
| E2E | Critical journeys on a **production build**: browse → PDP → cart → checkout (PayHere faked locally; real sandbox on staging smoke), register/login/reset, account pages, admin CRUD and RBAC denial, try-on happy and failure paths (fake provider) | **Playwright** (config exists: desktop, Pixel 5, iPad Pro 11 on Chromium) | CI (PR to staging) + manual on staging |
| Accessibility | axe on every key page and state (menus open, drawers, dialogs, carousel); manual keyboard and screen-reader pass per feature | `@axe-core/playwright` (installed) + manual checklist | CI + Phase 13 |
| Visual | Homepage, PLP, PDP, cart, checkout at 1440 / 768 / 375 | Playwright screenshots (or the existing dependency-free CDP scripts as a pattern) | On demand / before release |
| Performance | Lighthouse budgets: LCP ≤ 2.5 s, CLS ≤ 0.1, INP ≤ 200 ms (lab proxies), JS budget per route | Lighthouse CI or Chrome DevTools traces | Phase 13 + before release |
| Security | Authz matrix tests (each role × each protected action), rate-limit tests, header/CSP checks, `npm audit`, secret scanning, manual review of the PayHere and upload flows | Vitest/Playwright + CI steps | CI + Phase 13 |
| Sandbox smoke | Real PayHere sandbox: success card, failure card, cancel, duplicate notify | Manual script on staging, recorded | Phase 10 + release |

## 3. Critical journeys (E2E must-haves)
1. Guest: home → category → filter → PDP → select size/colour → add to cart → checkout → (fake) pay success → confirmation → email queued.
2. Payment failure and cancel → order stays unpaid, stock released after expiry, retry possible.
3. Register → verify email → login → address → wishlist → order history.
4. Google OAuth (mocked provider in CI; real on staging manual).
5. Forgot password → reset → old sessions revoked.
6. Admin: create product with variants and images → visible on the storefront; a customer is denied access to admin.
7. Discount code valid, expired and limit-reached cases.
8. Try-on: consent required; upload invalid file rejected; fake provider success → result → PDP → add to cart; provider failure shows an honest error; delete-now removes the assets.

## 4. Test data
- Seed script (Drizzle) with a deterministic catalogue (uses approved images), users per role, promotions and shipping zones.
- Factories for tests. No production data is ever used in tests.

## 5. CI pipeline target (Phase 5)
`npm ci` → typecheck → lint → unit → (DB) migrate + integration → build → E2E (Chromium, critical journeys) → upload traces on failure. PR into `main` additionally runs the full E2E + axe suite.
