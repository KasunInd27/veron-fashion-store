# VÉRON 2.0 — Specification-Driven Development (SDD)

**Specifications are the source of truth.** No significant feature is implemented without an *Approved* specification. Code, tests and documentation follow the spec. When they disagree, either the code is wrong or the spec is changed first through the change process below.

## 1. Directory structure

```
specs/
  README.md                    this file: process, IDs, lifecycle
  CHANGELOG.md                 version history of every spec (append-only)
  traceability.md              PR → FS → ADR → Task → Test matrix
  _templates/
    feature-spec.md            per-feature specification template
    tasks.md                   implementation task breakdown template
    change-request.md          requirement change / impact analysis template
  product/                     (Phase 1)
    prd.md                     Product Requirements Document — PR-xxx, NFR-xxx
    feature-catalogue.md       promoted from docs/plans/v2-feature-catalogue.md once approved
  design/                      (Phase 2)
    design-system.md           tokens, type, grid, components, motion, a11y rules
    pages/<page>.md            page-level layouts (home, PLP, PDP, cart, checkout…)
  architecture/                (Phases 3–4)
    data-model.md              approved entity/schema spec (Drizzle is generated FROM this)
    api-contracts.md           Server Actions + Route Handlers: inputs, outputs, errors, auth
    security.md                threat model, controls, authz matrix
  features/
    FS-01-storefront-shell/
      spec.md                  requirements, stories, AC, edge cases, validation, security, tests
      tasks.md                 implementation tasks (T-01-xx) with links to PRs
    FS-02-homepage-campaigns/
    …
  test-plans/                  (Phase 5) cross-feature test plans, E2E journeys
```

Supporting, non-normative documents live in `docs/` (audits, plans, ADRs). A spec may cite them, but they do not override a spec.

## 2. Identifier scheme

| Prefix | Meaning | Example |
|---|---|---|
| `PR-###` | Product requirement (PRD) | PR-012 "Customers can pay by card via PayHere" |
| `NFR-###` | Non-functional requirement | NFR-004 "LCP ≤ 2.5 s p75 on 4G mobile" |
| `FS-##` | Feature specification | FS-13 PayHere payments |
| `FR-##.##` | Functional requirement inside a feature | FR-13.04 |
| `US-##.##` | User story | US-13.01 |
| `AC-##.##.#` | Acceptance criterion (Given/When/Then) | AC-13.04.2 |
| `ADR-####` | Architecture decision | ADR-0004 |
| `DEC-##` | Open owner decision | DEC-05 |
| `T-##.##` | Implementation task | T-13.07 |
| `TC-##.##.#` | Test case (maps to an AC) | TC-13.04.2 |
| `RISK-##` | Risk register entry | RISK-03 |
| `AST-xxx-##` | Asset request | AST-HERO-01 |

Every test case name or annotation includes its `TC-` id. Every PR description lists the `FS`/`T` ids it implements.

## 3. Spec lifecycle

`Draft → In Review → Approved → In Implementation → Implemented → Verified` (plus `Superseded` and `Withdrawn`).

- **Approved** requires explicit owner approval, recorded in the spec header (date) and in `CHANGELOG.md`.
- **Verified** means every AC has at least one passing test linked in `traceability.md`.
- Specs use semantic versions: **major** = changed behaviour or AC, **minor** = added requirement, **patch** = wording.

## 4. Change process (when a requirement changes)

1. Open a change request (`_templates/change-request.md`). Describe the change and the reason.
2. **Impact analysis**: list affected PR/FS/ADR/T/TC ids using `traceability.md`, plus affected code, data migrations, assets and costs.
3. Owner reviews the impact and approves or rejects it.
4. Update the specs (version bump + CHANGELOG entry) **before** code.
5. Update tasks and tests, then implement. The PR references the change request.

## 5. Definition of Ready (a feature can start)
- Spec is Approved; ACs are testable; edge cases and security are listed.
- Required assets are delivered, or placeholders are explicitly approved.
- Dependencies (ADRs, DECs) are resolved.

## 6. Definition of Done (a feature is finished)
- All ACs pass in automated tests (unit, integration, E2E as specified).
- Typecheck, lint, build and tests are green in CI. Accessibility (axe) shows no serious or critical violations.
- Traceability updated. Spec status set to Implemented, then Verified after staging QA.
- No secrets in code. Env vars are documented in `.env.example` with placeholder values.
- Owner has reviewed the staging preview.
