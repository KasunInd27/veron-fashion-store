# VÉRON 2.0 — Phase 0 Completion Checklist & Approvals

| | |
|---|---|
| **Document ID** | CHK-V2-00 |
| **Date** | 2026-12-02 (v1.1: owner review outcomes applied 2026-12-02) |
| **Phase 0 deliverable** | 16 Phase 0 completion checklist |

## A. Deliverables

| # | Deliverable | Location | Done |
|---|---|---|---|
| 1 | Repository audit report | `docs/audit/v2-phase-00-repository-audit.md` §1 | ✅ |
| 2 | Existing technology inventory | same, §2 | ✅ |
| 3 | Existing frontend architecture analysis | same, §3 | ✅ |
| 4 | Git and deployment audit | same, §4 | ✅ (Vercel plan/env not visible: assumption) |
| 5 | Current vs proposed technology | same, §5 | ✅ |
| 6 | Recommended architecture and migration plan | `docs/architecture/v2-target-architecture.md` | ✅ |
| 7 | SDD directory structure | `specs/README.md`, `specs/_templates/*`, `specs/CHANGELOG.md`, `specs/traceability.md` | ✅ |
| 8 | Feature catalogue draft | `docs/plans/v2-feature-catalogue.md` | ✅ |
| 9 | Development roadmap | `docs/plans/v2-roadmap.md` | ✅ |
| 10 | Database domain/entity inventory | `docs/architecture/v2-domain-inventory.md` | ✅ |
| 11 | Risk register | `docs/plans/v2-risk-register.md` | ✅ |
| 12 | Third-party service / free-tier comparison | `docs/plans/v2-third-party-services.md` | ✅ |
| 13 | Asset requirements catalogue | `docs/plans/v2-asset-requirements.md` | ✅ |
| 14 | Testing strategy | `docs/plans/v2-testing-strategy.md` | ✅ |
| 15 | Git workflow | `docs/plans/v2-git-workflow.md` | ✅ |
| 16 | This checklist | `docs/plans/v2-phase-00-checklist.md` | ✅ |
| 17 | Next-step instructions | `docs/plans/v2-roadmap.md` §4 | ✅ |
| — | Decision log + ADR-0001…0006 | `docs/decisions/` | ✅ |

## B. Safety checks performed
- [x] Branch, status, history, remotes and stashes inspected before writing (`chore/sdd-foundation`, clean, = `staging`).
- [x] New files only. No existing file modified. No code, configuration or dependency change.
- [x] Protected `public/images` aggregate SHA-256 unchanged (`6852db0f…95e4` before and after).
- [x] No commit, push, merge, branch operation, install or Vercel change.
- [x] No secrets requested or written.

## C. Owner review outcome (2026-12-02)

Phase 0 was **approved in principle** on 2026-12-02, subject to the documentation corrections recorded here and in the [decision log](../decisions/README.md).

| # | Item | Phase 0 recommendation | **Owner outcome (2026-12-02)** |
|---|---|---|---|
| 1 | Corrected premise: no Vite→Next migration; rebuild inside the existing Next.js 16 repo (ADR-0002) | Approve | ✅ Approved in principle |
| 2 | Modular monolith architecture (ADR-0001) and source layout direction | Approve | ✅ Approved in principle |
| 3 | **DEC-02** Auth library | Better Auth | ✅ **Approved:** Better Auth 1.7.x with Drizzle integration (ADR-0003 accepted) |
| 4 | **DEC-08** Try-on provider strategy | Approve the spike | 🟡 **Conditional approval, for experimentation only:** a time-boxed Phase 5 feasibility spike. No provider commitment, no real-money cost without approval, no automatic paid switch, no non-commercial model in commercial deployment, honest-unavailable state kept. The final decision follows review of the spike report. |
| 5 | **DEC-04** Buy a domain | Approve before Phase 8 | ⏸ **Deferred.** No purchase. Continue on Vercel URLs. Before production email or custom-domain public media: evaluate the need, re-verify Resend and R2 requirements, present the annual cost, and get explicit approval. |
| 6 | **DEC-01** Promote current `staging` to production now | Yes | ❌ **Rejected.** Production (`main`) stays unchanged; `staging` = VÉRON 2.0 development; promotion only after v2.0 release gates plus explicit owner approval. |
| 7 | DEC-03 Guest checkout · DEC-05 LKR only · DEC-06 30-min reservation | Yes · Yes · Yes | ✅ Approved · ✅ Approved · ✅ Approved |
| 8 | DEC-07 TypeScript strict · DEC-12 Vitest | Yes · Yes | ✅ Approved (strict when implementation begins) · ✅ Approved (alongside Playwright) |
| 9 | DEC-09 English only · DEC-10 No try-on for kids/minors · DEC-11 ≤ 24 h retention | Yes · Yes · Yes | ✅ Approved (strings centrally structured for future i18n) · ✅ Approved · ✅ Approved (plus immediate user deletion) |
| 10 | Revised phase order (walking skeleton and spikes in Phase 5; RBAC in 8; admin CRUD in 11; Phase 2 design ahead of Phase 5) | Approve | ✅ Confirmed |
| 11 | SDD process, ID scheme, Definitions of Ready and Done; owner review gate at the end of every phase | Approve | ✅ Preserved and confirmed |
| 12 | Git workflow | Approve | ✅ Approved in principle (release flow updated for DEC-01) |
| 13 | Commit these Phase 0 docs on `chore/sdd-foundation` and open a PR to `staging` | Your call | ⏳ **Not yet authorised.** No commit, push, merge or branch operation has been performed. |
| 14 | DEC-14 Vercel plan policy | Hobby for portfolio | ✅ **Approved:** Hobby for the non-commercial portfolio demo; commercial deployment requires an eligible commercial plan or a client-owned account |
| 15 | **DEC-13** Icons and fonts | Decide in Phase 2 | 🔵 **Open** until Phase 2 (design spec evaluates typography, SVG icon libraries, brand identity) |
| 16 | **DEC-15** PayHere staging reachability | Decide in Phase 4 | 🔵 **Open** until Phase 4/5. Investigate a secure public webhook design; prefer narrowly scoped access to the notify endpoint over disabling all staging protection; verify signature, amount/currency, rate limiting, idempotency and event logging. |

Legend: ✅ approved · 🟡 conditionally approved · ⏸ deferred · ❌ rejected · 🔵 open · ⏳ awaiting owner action.

## D. Exit criteria for Phase 0 (corrected)

Phase 0 is complete when **all** of the following hold:
1. The approved decisions (items 1–3, 7–12, 14) are recorded in the decision log, the ADRs and the affected plans. ✅ Done (2026-12-02 correction pass).
2. The rejected decision (DEC-01), the deferred decision (DEC-04) and the conditional approval (DEC-08) are recorded with their conditions. They are **not** exit requirements.
3. The open decisions (DEC-13, DEC-15) are assigned to their deciding phase (Phase 2 and Phase 4/5). Resolving them is **not** a Phase 0 exit requirement.
4. **The owner approves this corrected Phase 0 documentation.** ⏳ Pending.

Committing the documentation (item 13) is a separate owner decision. It is not required for the phase to be complete.

Phase 1 (Product Requirements) starts only after criterion 4 is met.
