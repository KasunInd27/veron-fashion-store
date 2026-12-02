# VÉRON 2.0 — Product Requirements Document (PRD)

| | |
|---|---|
| **Document ID** | PRD-V2-01 |
| **Version** | 0.5 |
| **Status** | Draft. The skeleton baseline and **Batch 1 (§9.3 Shop the Look, FR-070 to FR-083) are owner-approved** (Batch 1 on 2026-12-03, §21.3). All other sections are draft, incomplete or placeholders and are not approved. Batch 1's pending criteria, U-6 matters and owner-confirmation items remain open. |
| **Date** | 2026-12-03 |
| **Phase** | Phase 1 — Product Requirements, Step 3 (skeleton) and Step 4 (requirements drafting) |
| **Authoritative source** | [Phase 1 Decision Register](decision-register.md) (DREG-V2-01) v1.0, approved 2026-12-02 |
| **Related** | [Phase 0 decision log](../../docs/decisions/README.md) · [Feature catalogue (draft)](../../docs/plans/v2-feature-catalogue.md) · [Domain inventory](../../docs/architecture/v2-domain-inventory.md) · [Target architecture](../../docs/architecture/v2-target-architecture.md) · [Risk register](../../docs/plans/v2-risk-register.md) · [SDD process](../README.md) |
| **Pending input** | Phase 1 Step 1 proposal Rev 4 (approved 2026-12-02) is not yet in the repository. Every section that depends on it is marked **Rev 4 pending**. |

> **Draft notice.** This version contains the document framework, the decision baseline, dependencies, assumptions and risks, open items, change control, the glossary and the Phase 0 alignment notes, which together form the owner-approved skeleton baseline. It also contains **Batch 1: the Shop the Look functional requirements (§9.3)**, with their entries in §17 and Appendix A. **Batch 1 was approved by the owner on 2026-12-03** (§21.3), including FR-073 and FR-074 and the nine proposal-based acceptance criteria, each approved individually. That approval does not resolve Batch 1's pending criteria, U-6 matters or owner-confirmation items, which remain open. The PRD as a whole remains a **Draft**: no other functional or non-functional requirement has been drafted, and nothing else in this document approves a requirement, a scope tier, an exclusion or a release gate.

## Contents

1. [Document control](#1-document-control)
2. [How to read this PRD](#2-how-to-read-this-prd)
3. [Decision baseline](#3-decision-baseline)
4. [Executive summary and product vision](#4-executive-summary-and-product-vision) — *placeholder*
5. [Problem statement and objectives](#5-problem-statement-and-objectives) — *placeholder*
6. [Target users and personas](#6-target-users-and-personas) — *placeholder*
7. [Product scope and release tiers](#7-product-scope-and-release-tiers) — *placeholder, Rev 4 pending*
8. [Key user journeys](#8-key-user-journeys) — *placeholder*
9. [Functional requirements](#9-functional-requirements) — *partially drafted: §9.3 Shop the Look (Batch 1, owner-approved 2026-12-03); other sections placeholders*
10. [Business rules and state models](#10-business-rules-and-state-models) — *placeholder*
11. [Non-functional requirements](#11-non-functional-requirements) — *placeholder*
12. [UX/UI requirements (behavioural)](#12-uxui-requirements-behavioural) — *placeholder*
13. [Data and domain requirements](#13-data-and-domain-requirements) — *placeholder*
14. [Integration requirements](#14-integration-requirements) — *placeholder*
15. [Security, privacy and accessibility cross-reference index](#15-security-privacy-and-accessibility-cross-reference-index) — *placeholder*
16. [Error handling and edge cases](#16-error-handling-and-edge-cases) — *placeholder*
17. [Acceptance criteria index](#17-acceptance-criteria-index) — *Batch 1 entries (owner-approved 2026-12-03)*
18. [Dependencies and constraints](#18-dependencies-and-constraints)
19. [Assumptions and risks](#19-assumptions-and-risks)
20. [Deferred and excluded scope](#20-deferred-and-excluded-scope) — *placeholder, Rev 4 pending*
21. [Open decisions and unresolved items](#21-open-decisions-and-unresolved-items)
22. [Change control](#22-change-control)
- [Appendix A — Traceability matrices](#appendix-a--traceability-matrices) — *Batch 1 entries (owner-approved 2026-12-03)*
- [Appendix B — Commercial-readiness checklist](#appendix-b--commercial-readiness-checklist) — *placeholder, Rev 4 pending*
- [Appendix C — Glossary](#appendix-c--glossary)
- [Appendix D — Phase 0 alignment notes](#appendix-d--phase-0-alignment-notes)

---

## 1. Document control

### 1.1 Purpose
This PRD states the product requirements for the VÉRON 2.0 demo release. It turns the owner's approved decisions into testable requirements (`FR-###`, `NFR-###`) with acceptance criteria (`AC-###.#`). It also records which items are still provisional, deferred or open.

### 1.2 Approval
The PRD follows the specification lifecycle in [`specs/README.md`](../README.md) §3: `Draft → In Review → Approved`. Approval needs explicit owner approval, recorded in this header and in the revision history below. Drafts are reviewed section by section; an approved batch does not approve the whole PRD. Approval of the skeleton baseline approved the document structure and conventions only; it did not approve any requirement. Each requirement batch needs its own explicit owner approval.

### 1.3 CR-001 notice
This PRD uses the identifier scheme approved by **DEC-P1-15**. [`specs/README.md`](../README.md) still shows the retired `PR-###` scheme. Updating it requires CR-001, which is **[OPEN]** (U-17) and not authorised. Until then, the README is unchanged and this PRD applies DEC-P1-15.

### 1.4 Revision history

| Version | Date | Change | Approved by |
|---|---|---|---|
| 0.1 | 2026-12-03 | Skeleton created: §§1–3, 18–19, 21–22, Appendices C and D, with placeholders for all other sections; owner review corrections applied. Batch 1 (§9.3 Shop the Look, with §17 and Appendix A entries) drafted within 0.1. | Skeleton baseline: owner (2026-12-03). Batch 1: **not approved**, awaiting owner review. |
| 0.2 | 2026-12-03 | New draft version (§22.1). Records the owner-approved MoSCoW priority **Must** for FR-070 to FR-083 only (§2.5, §9.3). Priority classification only: the Batch 1 requirements, acceptance criteria, PRD proposals and open dependencies are not approved by this revision. FR-073 and FR-074 keep the approved priority while remaining unapproved PRD proposals. | Owner (2026-12-03), priorities only |
| 0.3 | 2026-12-03 | New draft version (§22.1). Batch 1 audit corrections and traceability/convention clarification: AC-072.1 limited to the decided detail page; pending-criterion conventions clarified (§2.3, §2.5, §2.6, Appendix C); owner-confirmation items split into "proposed U-6" and "not proposed U-6"; Appendix A.3 U-6 coverage audited (FR-078 removed); approval of PRD proposals separated from batch approval, and no unused IDs reserved (§9.3, §21.3). Includes the Batch 1 audit consistency corrections made after 0.2. No requirement, acceptance criterion or PRD proposal is approved; only the Must priorities for FR-070 to FR-083 are owner-approved. | Not approved; awaiting owner review |
| 0.4 | 2026-12-03 | New draft version (§22.1). Owner decisions OD-A and OD-B recorded (§21.3). OD-A: U-6 classification confirmed for FR-073 and FR-076 (DEC-P1-14.5 [OPEN] remainder "other detailed behaviour"). OD-B: reserved stock recorded as an owner-confirmation dependency, not proposed for U-6, for FR-077, FR-078, FR-082 and FR-083; for FR-082 and FR-083 it is now listed separately from the scope of "unavailable". Dependency classification only: no requirement, acceptance criterion or PRD proposal is approved by this revision; only the Must priorities for FR-070 to FR-083 are owner-approved. | OD-A and OD-B: owner (2026-12-03). Requirements: not approved; awaiting owner review. |
| 0.5 | 2026-12-03 | New draft version (§22.1). Consolidated owner approval of **Batch 1** (§9.3 Shop the Look): FR-070 to FR-083 and all 26 active acceptance criteria. Individually approved: the PRD-proposal requirements FR-073 and FR-074, and the proposal-based acceptance criteria AC-071.2, AC-071.3, AC-072.2, AC-073.1, AC-074.2, AC-075.2, AC-078.3, AC-080.2 and AC-083.3. U-6 remains [OPEN]; all 16 pending criteria, the §9.3.5 owner-confirmation items (including reserved stock, OD-B) and OD-A remain unchanged and open. The Must priorities remain a separate approval. The rest of the PRD remains Draft. | Batch 1 and the individual proposal approvals: owner (2026-12-03). Overall PRD: Draft. |

---

## 2. How to read this PRD

### 2.1 Order of precedence
1. The approved [Decision Register](decision-register.md) (DREG-V2-01 v1.0).
2. Phase 1 Step 1 proposal Rev 4, only where it does not conflict with the register (**Rev 4 pending**: not yet available in the repository).
3. Phase 0 documents (decision log, ADRs, architecture, catalogue, inventory, plans).

Where a Phase 0 document differs from the register, the register governs. The difference is recorded in [Appendix D](#appendix-d--phase-0-alignment-notes); the Phase 0 document is not edited.

### 2.2 Decision status labels
These labels are used exactly as defined in DREG-V2-01:

| Label | Meaning |
|---|---|
| **[DECIDED]** | Explicitly approved by the owner. |
| **[PROVISIONAL]** | Approved by the owner as provisional only; may change without a change request until finalised. |
| **[DEFERRED]** | Explicitly postponed by the owner to a later phase or gate. |
| **[OPEN]** | Still requires a future owner decision, detailed specification or verification. |

Where an owner ruling covered only part of a recommendation, only that part is [DECIDED]; the remainder is [OPEN] (DREG §Status labels).

### 2.3 Basis labels
Every requirement states its **basis**. The three kinds of basis are kept distinct and never merged:

| Basis | Meaning | Effect |
|---|---|---|
| **Decision** (DEC-xx, DEC-P1-xx, A-x, ADR-0003, ADR-0005 owner ruling) | Covered by an owner decision | Inherits the **exact status recorded** for the cited decision or decision part: [DECIDED], [PROVISIONAL], [DEFERRED] or [OPEN] (or, for Phase 0 decision-log entries, the status recorded there) |
| **Phase 0 direction (approved in principle)** | Architectural direction from ADR-0001, ADR-0002, ADR-0004, ADR-0006 or ARCH-V2-00 | Approved *direction* only. Technical details in these documents are not product requirements. A requirement that goes beyond the direction is a PRD proposal. |
| **PRD proposal** | Not covered by an approved decision | Not approved until the owner explicitly approves it. Includes every NFR threshold (for example LCP, CLS, INP, WCAG 2.2 AA) and every Phase 0 catalogue capability not covered by a ruling. |

Status inheritance rules:
1. A requirement carries the exact status of the decision part it cites. Where a ruling is split (for example "[DECIDED]; remainder [OPEN]"), only the part with the cited status is relied on.
2. Only a [DECIDED] or [PROVISIONAL] decision part can be the basis of a requirement obligation. [PROVISIONAL] is shown on the requirement.
3. A [DEFERRED] or [OPEN] decision part is never stated as a requirement obligation and is never approved by drafting, by PRD approval or by an acceptance criterion. It is recorded only as an open dependency (U-x, §21) and, where relevant, as `AC pending — U-x` (§2.6).
4. Approving the PRD approves the requirements it states. It does not change the status of any [PROVISIONAL], [DEFERRED] or [OPEN] decision; only an explicit owner ruling does.
5. An undecided detail that the Decision Register does not record is not a decision part and has no decision status. It is never presented as an official U-item. It is recorded as an owner-confirmation dependency and, where relevant, as an owner-confirmation pending criterion (§2.6).

### 2.4 Identifiers

| Prefix | Use | Range / form | Basis |
|---|---|---|---|
| `FR-###` | Functional requirement | FR-001 to FR-499 | DEC-P1-15; range approved by owner 2026-12-03 |
| `NFR-###` | Non-functional requirement | NFR-500 to NFR-699 | DEC-P1-15; range approved by owner 2026-12-03 |
| `AC-###.#` | Acceptance criterion; `###` is the parent FR or NFR number | e.g. AC-042.1, AC-512.3 | DEC-P1-15 |
| `FR-##.##` | Refinement inside a feature specification | e.g. FR-12.04 | DEC-P1-15 |

Rules:
- IDs are three-digit and zero-padded. PRD IDs never contain a dot before the AC suffix; feature refinements always do.
- IDs are **never reused or renumbered**. A removed requirement keeps its ID with the status `Withdrawn` or `Superseded by FR-###`.
- Numbering blocks within the FR range group requirements by domain. A block does not imply scope or tier.
- `PR-###` is retired (DEC-P1-15) and is not used.
- This PRD defines no feature-level AC or test-case convention. Feature-level conventions stay as in the Phase 0 documents until CR-001 or another change is separately authorised.

### 2.5 Requirement fields

| Field | Content |
|---|---|
| ID / title | `FR-###` or `NFR-###` and a short name |
| Statement | One testable obligation: "The system shall …" |
| Tier | MVP, v2.x or Owner-Gated, only where an approved source assigns it; otherwise **Rev 4 pending** |
| Priority | MoSCoW. This is a **PRD drafting convention**, not a previously approved product decision; every priority assigned in this PRD is subject to owner approval with its batch. Assigned only where MVP membership is established by an approved source; **never assigned to an item whose MVP membership is Rev 4 pending**. A priority the owner has explicitly approved is marked "owner-approved priority only"; that approval covers the priority alone and does not approve the requirement. Approved so far: Must for FR-070 to FR-083 (2026-12-03, §1.4). |
| Basis | See §2.3 |
| Basis status | The exact status of the cited decision part (§2.3), or `PRD proposal` |
| Depends on open items | U-x for undecided matters recorded in the Decision Register; owner-confirmation items (§2.6) for undecided details the register does not record |
| Planned FS | `FS-##` from the Phase 0 feature catalogue, for traceability only |
| Requirement status | Draft → Approved |

### 2.6 Acceptance criteria
- Format: **Given** (state and actor) **When** (one action) **Then** (observable, measurable outcome).
- Each criterion has a type: Positive, Negative, Boundary, Permission, Security, Failure or Accessibility.
- Each criterion names a verification method: Unit, Integration, Contract, E2E, Accessibility, Manual or Inspection.
- One behaviour per criterion. No "should", "fast" or "user-friendly". No implementation detail unless a decision fixes it.
- Undecided values are written as configuration parameters, never as invented numbers.
- Where the outcome itself is undecided, the criterion is listed as **pending** and has **no AC ID**. There are two kinds of pending criterion:
  - **Official open item — `AC pending — U-x`.** The undecided matter is recorded as unresolved in the Decision Register: in the U-x entry itself, or in an [OPEN] remainder of a decision that the register groups under that U-x (for example, the [OPEN] remainders of DEC-P1-14.1, DEC-P1-14.2 and DEC-P1-14.5, which are Q-10 details under U-6).
  - **Owner confirmation — `AC pending — Owner confirmation (proposed U-x)` or `AC pending — Owner confirmation (not proposed U-x)`.** The undecided matter is not recorded in the register. It is never represented as an official U-item. "Proposed U-x" means tracking it under an existing U-item is proposed, subject to owner confirmation; "not proposed U-x" means no such tracking is proposed.
- A pending criterion of either kind receives an AC ID only after the owner decides the matter. Acceptance criteria never resolve an open decision.

### 2.7 Normative wording and markers
- **shall** — a requirement. **Note** — information only, not a requirement.
- **Rev 4 pending** — content depends on Step 1 Rev 4, which is not yet available. Nothing so marked is approved.
- **Placeholder** — a section not yet drafted.

---

## 3. Decision baseline

This section indexes the decisions the PRD relies on. **The text of each decision is not restated here; the source document governs.** Statuses are reproduced as recorded.

### 3.1 Phase 0 decisions (decision log)

Source: [Phase 0 decision log](../../docs/decisions/README.md), as listed in DREG §1. DEC-07 and DEC-12 are cited from the decision log; they are not in the register and the register is not changed to add them.

| ID | Subject (as titled in the decision log) | Owner decision as recorded | Cited in DREG §1 |
|---|---|---|---|
| DEC-01 | Promote today's Next.js `staging` to production (`main`) now? | Rejected (b chosen) | Yes |
| DEC-02 | Authentication library | Approved (ADR-0003 accepted) | Yes, as DEC-02 / ADR-0003 |
| DEC-03 | Guest checkout? | Approved | Yes |
| DEC-04 | Custom domain for email and R2 public media | Deferred | Yes |
| DEC-05 | Store currency | Approved | Yes |
| DEC-06 | Stock reservation | Approved | Yes |
| DEC-07 | TypeScript `strict` | Approved | No (cited from the decision log) |
| DEC-08 | Virtual try-on provider | Conditionally approved (Phase 5 experiment only) | Yes, as DEC-08 / ADR-0005 |
| DEC-09 | Language(s) | Approved | Yes |
| DEC-10 | Kids and try-on | Approved | Yes |
| DEC-11 | Try-on photo retention | Approved | Yes |
| DEC-12 | Re-introduce Vitest | Approved | No (cited from the decision log) |
| DEC-13 | Icon set and fonts | Open | Listed as still open (U-18) |
| DEC-14 | Vercel plan | Approved | Yes |
| DEC-15 | Staging protection vs PayHere notify | Open | Listed as still open (U-18) |

### 3.2 Architecture decision records

| ID | Title | Status as recorded in the decision log | Basis label in this PRD |
|---|---|---|---|
| ADR-0001 | Modular monolith on Next.js 16 App Router | Proposed — approved in principle | Phase 0 direction (approved in principle) |
| ADR-0002 | Evolve the existing Next.js repo in place | Proposed — approved in principle | Phase 0 direction (approved in principle) |
| ADR-0003 | Authentication library: Better Auth 1.7.x + Drizzle | Accepted | Decision (DEC-02) |
| ADR-0004 | PayHere Checkout: server hash, verified notify, idempotent state machine | Proposed — approved in principle; webhook reachability open (DEC-15) | Phase 0 direction (approved in principle) |
| ADR-0005 | Virtual try-on: provider abstraction, honest-unavailable rule, Phase 5 feasibility spike | Proposed — conditionally approved for the Phase 5 experiment only; provider choice pending (DEC-08) | Decision, limited to the owner ruling recorded in ADR-0005. The no-fake rule continues to apply as a Phase 0 decision (DREG §2.3). |
| ADR-0006 | Media: `public/` for static brand assets, R2 for managed and private media | Proposed — approved in principle; custom-domain delivery deferred (DEC-04) | Phase 0 direction (approved in principle) |
| ARCH-V2-00 | Recommended architecture and migration plan (v0.2) | Approved in principle 2026-12-02 | Phase 0 direction (approved in principle) |

### 3.3 Phase 1 Step 1 decisions

Source: [DREG §1](decision-register.md#1-decisions-already-in-force-not-reopened).

| ID | Subject | Status as recorded |
|---|---|---|
| DEC-P1-01 | Try-On in the MVP: promotional entry point and honest unavailable state | In force (DREG §1) |
| DEC-P1-02 | Guest checkout and email verification | In force (DREG §1) |
| DEC-P1-03 | Price display and tax | In force (DREG §1) |
| DEC-P1-04 | Payment methods in the MVP | In force (DREG §1) |
| Rev 4 tiers | Full Try-On tier | In force (DREG §1). The tier definitions themselves are **Rev 4 pending**. |

### 3.4 Phase 1 Step 2 decisions

Source: [DREG §2](decision-register.md#2-step-2-decision-register-owner-rulings-of-2026-12-02). One row per register row. "Ruling" is reproduced as recorded. Undecided remainders are tracked in §21.

| ID | Question (as recorded) | Ruling | Status | Undecided remainder | DREG |
|---|---|---|---|---|---|
| DEC-P1-05 | Q-1 Email/password verification | A | [DECIDED] | — | §2.1 |
| DEC-P1-06 | Q-2 Unverified account permissions | A | [DECIDED] | — | §2.1 |
| DEC-P1-06 | Q-2 Unverified account clean-up | — | [PROVISIONAL] | U-14 | §2.1 |
| DEC-P1-07 | Q-3 Password reset for non-owner accounts | A | [DECIDED] | — | §2.1 |
| DEC-P1-08 | Q-4 Google OAuth consent screen | B | [DECIDED]; remainder [OPEN] | U-2 | §2.1 |
| DEC-P1-10 | Q-6 Transactional email in the demo | A | [DECIDED] | — | §2.1 |
| DEC-P1-11 | Q-7 Guest order access mechanism | G-a + G-c | [DECIDED] | U-3 | §2.2 |
| DEC-P1-11a | Q-7 Credential expiry | Fixed 180 days from order creation | [DECIDED]; remainder [OPEN] | U-3, U-4 | §2.2 |
| DEC-P1-09 | Q-5 Guest-order linking | C + D | [DECIDED] | — | §2.2 |
| DEC-P1-12 | Q-8 Full Try-On timing | C | [DECIDED] | — | §2.3 |
| — | Q-8 Release-gate rule | — | [OPEN] | U-5 | §2.3 |
| DEC-P1-13 | Q-9 Provider abstraction in the MVP | A | [DECIDED] | — | §2.3 |
| DEC-P1-21 | Q-17 Entry-point placements | A | [DECIDED] | — | §2.3 |
| — | Q-17 Details | — | [OPEN] | U-12 | §2.3 |
| DEC-P1-19 | Q-15 Category set | B | [DECIDED] | — | §2.4 |
| — | Q-15 Labels and order | — | [DEFERRED] | U-11 | §2.4 |
| DEC-P1-14.1 | Q-10.1 Tagged product out of stock | B | [DECIDED]; remainder [OPEN] | U-6 | §2.4 |
| DEC-P1-14.2 | Q-10.2 Variant and size selection | B | [DECIDED]; remainder [OPEN] | U-6 | §2.4 |
| DEC-P1-14.3 | Q-10.3 Individual items vs whole look | C | [DECIDED] | — | §2.4 |
| DEC-P1-14.4 | Q-10.4 Partial look availability | C | [DECIDED] | — | §2.4 |
| DEC-P1-14.5 | Q-10.5 Looks and placement | A | [DECIDED]; remainder [OPEN] | U-6 | §2.4 |
| DEC-P1-17 | Q-13 Shipping structure | Flat rate per zone | [DECIDED] | — | §2.5 |
| — | Q-13 Values | — | [DEFERRED] | U-8 | §2.5 |
| — | Q-13 Delivery options | — | [OPEN] | U-9 | §2.5 |
| DEC-P1-18 | Q-14 Contact route | Contact information page only | [DECIDED] | — | §2.5 |
| — | Q-14 Returns and cancellation | — | [OPEN] | U-10 | §2.5 |
| DEC-P1-16 | Q-12 Production delivery of admin-uploaded media | Deferred | [DEFERRED] | U-7 | §2.6 |
| DEC-P1-15 | Q-11 Requirement ID scheme | B | [DECIDED] | — | §2.6 |
| — | Q-11 CR-001 | — | [OPEN] | U-17 | §2.6 |
| DEC-P1-20 | Q-16 Portfolio reviewer admin visibility | A | [DECIDED] | — | §2.6 |
| DEC-P1-22a | Q-18 Assumptions | A-1 to A-7 approved | [DECIDED] | — | §2.6 |
| DEC-P1-22b | Q-18 Scope moves to v2.x | Approved | [DECIDED] | — | §2.6 |
| — | Q-18 Proposed exclusions | — | [OPEN] | U-13 | §2.6 |
| DEC-P1-23 | Q-19 Retention schedule | Remains provisional | [PROVISIONAL] | U-14 | §2.6 |
| — | Q-19 Other items | — | [OPEN] | U-15 | §2.6 |
| DEC-P1-24 | Q-20 Commercial-readiness checklist | A | [DECIDED] | — | §2.6 |
| — | Q-20 v2.0 release-gate items | — | [OPEN] | U-16 | §2.6 |

### 3.5 Owner conventions for this PRD (2026-12-03)
Recorded from the owner's Step 3 approach reviews. These are document conventions, not product decisions, and they do not change the register.
1. **MVP** describes the minimum approved feature scope targeted for the v2.0 demo release (see [Appendix C](#appendix-c--glossary)). This does not resolve U-16 and does not approve any v2.0 release gate.
2. FR-001 to FR-499, NFR-500 to NFR-699 and AC-###.#, as in §2.4.
3. [Appendix A](#appendix-a--traceability-matrices) is the authoritative Phase 1 traceability matrix. `specs/traceability.md` is not modified.
4. The basis label "Phase 0 direction (approved in principle)" applies as in §2.3.
5. Normative security, privacy and accessibility requirements are stated once, in their domain section; §15 holds only cross-references.

---

## 4. Executive summary and product vision
*Placeholder — not yet drafted. Any approved scope statement from Step 1 Rev 4 is **Rev 4 pending**.*

## 5. Problem statement and objectives
*Placeholder — not yet drafted. Objectives not covered by an approved decision will be marked PRD proposal.*

## 6. Target users and personas
*Placeholder — not yet drafted. Actors named in the register: guest shopper, unverified registrant (DEC-P1-06), registered customer, admin, portfolio reviewer (DEC-P1-20) and Staff (v2.x, DEC-P1-22b). Any persona definitions from Step 1 Rev 4 are **Rev 4 pending**.*

## 7. Product scope and release tiers
*Placeholder — **Rev 4 pending**. The MVP, v2.x and Owner-Gated tier definitions come from Step 1 Rev 4. No tier will be assigned on assumption. Available now: the MVP term (§3.5, Appendix C), the v2.x moves (DREG §4.1) and the MVP scope effects (DREG §4.2).*

## 8. Key user journeys
*Placeholder — drafted after the functional requirement batches.*

## 9. Functional requirements
*Partially drafted. §9.3 Shop the Look (Batch 1) was approved by the owner on 2026-12-03; its pending criteria and open dependencies remain open. All other sections are not yet drafted and nothing in them is approved. Planned domain sections:*

| Section | Domain | Source readiness |
|---|---|---|
| 9.1 | Storefront shell, navigation and content pages | Partial — Rev 4 pending for MVP membership |
| 9.2 | Catalogue, product page and search | Partial — Rev 4 pending for MVP membership |
| 9.3 | Shop the Look | **Approved (Batch 1, owner, 2026-12-03)**; open remainders under U-6 and details awaiting owner confirmation (§9.3.5) remain open |
| 9.4 | Try-On entry points and honest unavailable state | Approved sources available |
| 9.5 | Identity and accounts | Approved sources available |
| 9.6 | Cart and wishlist | Partial — Rev 4 pending for MVP membership |
| 9.7 | Checkout, pricing, discounts and shipping | Partial — Rev 4 pending for discount scope |
| 9.8 | Orders, guest order access and linking | Approved sources available |
| 9.9 | Payments (PayHere Sandbox) | Approved sources available for the decided core |
| 9.10 | Transactional email and outbox | Approved sources available |
| 9.11 | Administration | Partial — Rev 4 pending for the MVP capability set |
| 9.12 | Demo labelling, legal and privacy pages | Partial |

### 9.3 Shop the Look

**Batch 1 — approved by the owner on 2026-12-03 (§21.3).** The approval covers FR-070 to FR-083 and their 26 active acceptance criteria, including the individually approved PRD proposals FR-073 and FR-074 and the nine proposal-based acceptance criteria. It does **not** resolve any pending criterion, U-6 matter or §9.3.5 item: those remain open and unapproved, and pending criteria have no AC ID. AC-074.1 remains withdrawn.

Sources: DEC-P1-14.1 to DEC-P1-14.5 ([DREG §2.4](decision-register.md#24-catalogue-and-merchandising)) and the Shop the Look MVP scope effects in [DREG §4.2](decision-register.md#42-mvp-scope-effects-decided). Undecided remainders recorded in the register are tracked under U-6 (§21.1). Undecided details that the register does not record are listed in §9.3.5: items 1 to 5 are proposed for tracking under U-6, subject to owner confirmation ("Owner confirmation (proposed U-6)"); items 6 and 7 need owner confirmation only and are not proposed for U-6 tracking ("Owner confirmation (not proposed U-6)"). None of them is an official U-6 item.

Conventions used in this section:
- **Numbering:** the identifier scheme (DEC-P1-15) and the FR and NFR ranges (§2.4) are approved. Batch 1 uses FR-070 to FR-083. §2.4 allows domain numbering blocks but sets no block sizes; no unused IDs are reserved for this section, and FR-084 onward are simply unassigned. Defining block boundaries is optional and is not a condition of approving Batch 1.
- **Tier:** Shop the Look is MVP under DREG §4.2 [DECIDED]. A requirement whose basis is *PRD proposal* is MVP only if the owner approves that requirement; FR-073 and FR-074 were approved on 2026-12-03 and are therefore MVP.
- **Priority:** the owner approved the priority **Must** for FR-070 to FR-083 on 2026-12-03 (§1.4). That priority decision is separate from the Batch 1 requirement approval of 2026-12-03, and neither decision resolves any open dependency.
- **AC basis:** an acceptance criterion has the same basis as its parent requirement unless its row says otherwise.
- **Terms:** a *tagged product* is a product tagged in a look. The *look panel* is the panel named in DEC-P1-14.2 in which a look's tagged products are selected and added. In the acceptance criteria below, *out of stock* is used only for the unambiguous case of a tagged product with no stock in any of its variants (see §9.3.5, items 1 and 6). *Unavailable* (FR-082, FR-083) is used as in DEC-P1-14.4 ("Partial look availability"); it includes at least an out-of-stock item, and whether it also covers other cases, such as a product that is no longer published, is not decided (§9.3.5, item 7).

#### 9.3.1 Looks and placement

##### FR-070 — Four looks in the MVP

| Field | Value |
|---|---|
| Statement | The system shall make four looks available to customers. |
| Tier | MVP (DREG §4.2) |
| Priority | Must — owner-approved (2026-12-03, §1.4). This priority decision is separate from the Batch 1 requirement approval. |
| Basis | DEC-P1-14.5 ("Four looks in the MVP") |
| Basis status | [DECIDED] |
| Open dependencies | — |
| Planned FS | FS-20 |
| Status | **Approved** — owner, 2026-12-03 (Batch 1) |

| AC | Parent | Type | Given / When / Then | Verification |
|---|---|---|---|---|
| AC-070.1 | FR-070 | Positive | **Given** the MVP store content, **When** a customer opens the looks index page, **Then** exactly four looks are listed. | E2E; Inspection |

##### FR-071 — Looks index page

| Field | Value |
|---|---|
| Statement | The system shall provide a looks index page at `/looks` that lists every look available to customers. |
| Tier | MVP (DREG §4.2) |
| Priority | Must — owner-approved (2026-12-03, §1.4). This priority decision is separate from the Batch 1 requirement approval. |
| Basis | DEC-P1-14.5 ("`/looks` index") |
| Basis status | [DECIDED] |
| Open dependencies | — |
| Planned FS | FS-20 |
| Status | **Approved** — owner, 2026-12-03 (Batch 1) |

| AC | Parent | Type | Given / When / Then | Verification |
|---|---|---|---|---|
| AC-071.1 | FR-071 | Positive | **Given** four looks are available, **When** a customer requests `/looks`, **Then** the page lists each of the four looks. | E2E |
| AC-071.2 | FR-071 | Positive | **Given** the looks index page is displayed, **When** the customer selects a listed look, **Then** that look's detail page (`/looks/[slug]`) is displayed. *AC basis: PRD proposal, approved by the owner (2026-12-03).* | E2E |
| AC-071.3 | FR-071 | Permission | **Given** a visitor who is not signed in, **When** the visitor requests `/looks`, **Then** the page is displayed without a sign-in prompt. *AC basis: PRD proposal, approved by the owner (2026-12-03).* | E2E |

##### FR-072 — Look detail pages

| Field | Value |
|---|---|
| Statement | The system shall provide a detail page for each look at `/looks/[slug]`, where `[slug]` identifies the look. |
| Tier | MVP (DREG §4.2) |
| Priority | Must — owner-approved (2026-12-03, §1.4). This priority decision is separate from the Batch 1 requirement approval. |
| Basis | DEC-P1-14.5 ("`/looks/[slug]` pages") |
| Basis status | [DECIDED] |
| Open dependencies | — (slug format is a Phase 3 design matter, not a product decision) |
| Planned FS | FS-20 |
| Status | **Approved** — owner, 2026-12-03 (Batch 1) |

| AC | Parent | Type | Given / When / Then | Verification |
|---|---|---|---|---|
| AC-072.1 | FR-072 | Positive | **Given** a look available to customers, **When** a customer requests that look's `/looks/[slug]` URL, **Then** the detail page of that look, and not of any other look, is displayed. *(The tagged-product panel on this page is covered by FR-073, an owner-approved PRD proposal, and is not part of this criterion.)* | E2E |
| AC-072.2 | FR-072 | Negative | **Given** no look has the slug requested, **When** a customer requests `/looks/<that slug>`, **Then** a not-found page is displayed with HTTP status 404 and no look content. *AC basis: PRD proposal, approved by the owner (2026-12-03).* | E2E |

##### FR-073 — Look panel on the detail page

| Field | Value |
|---|---|
| Statement | The system shall present the look panel, listing the look's tagged products, on each look detail page. |
| Tier | MVP (DREG §4.2; PRD proposal approved by the owner 2026-12-03) |
| Priority | Must — owner-approved (2026-12-03, §1.4). This priority decision is separate from the Batch 1 requirement approval. |
| Basis | PRD proposal. DEC-P1-14.2 names the look panel but does not state where it appears. |
| Basis status | PRD proposal — approved by the owner (2026-12-03) |
| Open dependencies | U-6 (DEC-P1-14.5 [OPEN] remainder "other detailed behaviour": whether the look panel, or any add-to-cart action, is available in the homepage placement). U-6 classification confirmed by the owner (OD-A, §21.3). |
| Planned FS | FS-20 |
| Status | **Approved** — owner, 2026-12-03 (Batch 1); individually approved PRD proposal |

| AC | Parent | Type | Given / When / Then | Verification |
|---|---|---|---|---|
| AC-073.1 | FR-073 | Positive | **Given** a look with tagged products, **When** its detail page is displayed, **Then** the look panel lists every tagged product of that look. *AC basis: PRD proposal (inherited from FR-073), approved by the owner (2026-12-03). The look panel's availability in the homepage placement remains pending under U-6.* | E2E |
| *AC pending — U-6* | FR-073 | — | Whether the look panel, or any add-to-cart action, is available in the homepage placement. | — |

##### FR-074 — Hotspots on the look image

| Field | Value |
|---|---|
| Statement | The system shall display a hotspot on the look image for each tagged product, subject to any maximum hotspot count decided under U-6. |
| Tier | MVP (DREG §4.2; PRD proposal approved by the owner 2026-12-03) |
| Priority | Must — owner-approved (2026-12-03, §1.4). This priority decision is separate from the Batch 1 requirement approval. |
| Basis | PRD proposal. Hotspots are presupposed by DEC-P1-14.1 ("Hotspot remains visible") and by U-6 ("maximum hotspots"), but no ruling states that every tagged product has a hotspot. |
| Basis status | PRD proposal — approved by the owner (2026-12-03) |
| Open dependencies | U-6 (maximum hotspots; accessible list alternative; DEC-P1-14.5 remainder "other detailed behaviour") |
| Planned FS | FS-20 |
| Status | **Approved** — owner, 2026-12-03 (Batch 1); individually approved PRD proposal |

Hotspot matters are kept separate:

| # | Matter | Status | Where it is handled |
|---|---|---|---|
| 1 | An out-of-stock tagged product's hotspot remains visible with "Out of stock"; adding is disabled | [DECIDED] (DEC-P1-14.1) | FR-077, FR-078 |
| 2 | A hotspot is displayed for every tagged product | PRD proposal, approved by the owner (2026-12-03) | This requirement (FR-074) |
| 3 | Maximum number of hotspots per look | [OPEN] (U-6) | AC pending below |
| 4 | Accessible list alternative to the hotspots | [OPEN] (U-6) | AC pending below |
| 5 | What activating a hotspot does | [OPEN] (U-6, DEC-P1-14.5 remainder "other detailed behaviour") | AC pending below |

FR-074 does not set, remove or imply a maximum hotspot count. Until U-6 is decided, no acceptance criterion asserts how many hotspots a look shows.

| AC | Parent | Type | Given / When / Then | Verification |
|---|---|---|---|---|
| AC-074.1 | FR-074 | — | **Withdrawn in draft 0.1** (owner review): it asserted one hotspot for every tagged product with no limit, which depends on the open maximum hotspot count. Replaced by the pending criterion below. The ID is not reused. | — |
| AC-074.2 | FR-074 | Accessibility | **Given** the look detail page, **When** a keyboard-only user moves through the page, **Then** every hotspot can be reached with the keyboard, shows visible focus, and can be activated with the keyboard with the same result as activating it with a pointer. *AC basis: PRD proposal, approved by the owner (2026-12-03) (keyboard accessibility is not covered by a Decision Register decision; NFR targets remain PRD proposals, §11). What activation does remains pending under U-6; this criterion requires only keyboard–pointer parity.* | E2E; Manual |
| *AC pending — U-6* | FR-074 | — | A hotspot is shown for every tagged product of a look (depends on the maximum hotspot count). | — |
| *AC pending — U-6* | FR-074 | — | Maximum number of hotspots per look. | — |
| *AC pending — U-6* | FR-074 | — | Accessible list alternative to the hotspots. | — |
| *AC pending — U-6* | FR-074 | — | What activating a hotspot does (DEC-P1-14.5 remainder "other detailed behaviour"). | — |

##### FR-075 — Homepage placement

| Field | Value |
|---|---|
| Statement | The system shall display looks on the homepage. |
| Tier | MVP (DREG §4.2) |
| Priority | Must — owner-approved (2026-12-03, §1.4). This priority decision is separate from the Batch 1 requirement approval. |
| Basis | DEC-P1-14.5 ("homepage placement") |
| Basis status | [DECIDED] |
| Open dependencies | U-6 (homepage look count, meaning how many of the four looks are displayed on the homepage) |
| Planned FS | FS-20; FS-02 |
| Status | **Approved** — owner, 2026-12-03 (Batch 1) |

| AC | Parent | Type | Given / When / Then | Verification |
|---|---|---|---|---|
| AC-075.1 | FR-075 | Positive | **Given** looks are available to customers, **When** a customer opens the homepage, **Then** at least one look is displayed. | E2E |
| AC-075.2 | FR-075 | Positive | **Given** a look is displayed on the homepage, **When** the customer selects it, **Then** that look's detail page is displayed. *AC basis: PRD proposal, approved by the owner (2026-12-03).* | E2E |
| *AC pending — U-6* | FR-075 | — | Number of the four looks displayed on the homepage (homepage look count). | — |
| *AC pending — U-6* | FR-075 | — | Which looks are displayed on the homepage, and in what order, if fewer than four (DEC-P1-14.5 remainder "other detailed behaviour"). | — |

##### FR-076 — PDP "Featured in this look" link

| Field | Value |
|---|---|
| Statement | For each product tagged in a look, the system shall display a "Featured in this look" link on that product's PDP that leads to the look's detail page. |
| Tier | MVP (DREG §4.2) |
| Priority | Must — owner-approved (2026-12-03, §1.4). This priority decision is separate from the Batch 1 requirement approval. |
| Basis | DEC-P1-14.5 ("PDP 'Featured in this look' links") |
| Basis status | [DECIDED] |
| Open dependencies | U-6 (DEC-P1-14.5 [OPEN] remainder "other detailed behaviour": products tagged in more than one look). U-6 classification confirmed by the owner (OD-A, §21.3). |
| Planned FS | FS-20; FS-04 |
| Status | **Approved** — owner, 2026-12-03 (Batch 1) |

| AC | Parent | Type | Given / When / Then | Verification |
|---|---|---|---|---|
| AC-076.1 | FR-076 | Positive | **Given** a product tagged in exactly one look, **When** a customer opens that product's PDP, **Then** a "Featured in this look" link is shown, and selecting it displays that look's detail page. | E2E |
| AC-076.2 | FR-076 | Negative | **Given** a product not tagged in any look, **When** a customer opens that product's PDP, **Then** no "Featured in this look" link is shown. | E2E |
| *AC pending — U-6* | FR-076 | — | PDP behaviour for a product tagged in more than one look. | — |

#### 9.3.2 Out-of-stock tagged products

##### FR-077 — Out-of-stock hotspot remains visible

| Field | Value |
|---|---|
| Statement | When a tagged product is out of stock, the system shall keep its hotspot visible and mark it "Out of stock". |
| Tier | MVP (DREG §4.2) |
| Priority | Must — owner-approved (2026-12-03, §1.4). This priority decision is separate from the Batch 1 requirement approval. |
| Basis | DEC-P1-14.1 ("Hotspot remains visible with 'Out of stock'") |
| Basis status | [DECIDED] |
| Open dependencies | U-6 (all-items-unavailable behaviour). Owner confirmation (proposed U-6): product-level vs variant-level stock (§9.3.5 item 1). Owner confirmation (not proposed U-6): reserved stock (§9.3.5 item 6). Neither is an official U-6 item. |
| Planned FS | FS-20 |
| Status | **Approved** — owner, 2026-12-03 (Batch 1) |

| AC | Parent | Type | Given / When / Then | Verification |
|---|---|---|---|---|
| AC-077.1 | FR-077 | Positive | **Given** a look in which one tagged product has no stock in any variant and the others are in stock, **When** the look detail page is displayed, **Then** the out-of-stock product's hotspot is visible and marked "Out of stock", and the hotspots of the other, in-stock tagged products are not marked "Out of stock". | E2E |
| AC-077.2 | FR-077 | Boundary | **Given** a tagged product whose stock, summed across all of its variants, is exactly one unit, **When** the look detail page is displayed, **Then** its hotspot is not marked "Out of stock"; **and when** that last unit is no longer available, so that no variant of the product has stock, and the page is displayed again, **Then** the hotspot is visible and marked "Out of stock". This criterion covers only the all-variants case; it does not decide whether "Out of stock" applies when only the tagged variant has no stock (AC pending below; §9.3.5 item 1). | Integration; E2E |
| *AC pending — U-6* | FR-077 | — | Behaviour when every tagged item in the look is unavailable. | — |
| *AC pending — Owner confirmation (proposed U-6)* | FR-077 | — | Whether "Out of stock" applies when the tagged variant has no stock but other variants of the product do. Not an official U-6 item in the approved Decision Register; tracking it under U-6 requires owner confirmation (§9.3.5 item 1). | — |

##### FR-078 — Adding an out-of-stock tagged product is disabled

| Field | Value |
|---|---|
| Statement | The system shall not add an out-of-stock tagged product to the cart from the look panel. |
| Tier | MVP (DREG §4.2) |
| Priority | Must — owner-approved (2026-12-03, §1.4). This priority decision is separate from the Batch 1 requirement approval. |
| Basis | DEC-P1-14.1 ("adding is disabled") |
| Basis status | [DECIDED] |
| Open dependencies | Owner confirmation (proposed U-6): product-level vs variant-level stock (§9.3.5 item 1). Owner confirmation (not proposed U-6): reserved stock (§9.3.5 item 6). No official U-6 item affects this requirement: the undecided all-items-unavailable behaviour does not change the rule that an out-of-stock product is not added. |
| Planned FS | FS-20 |
| Status | **Approved** — owner, 2026-12-03 (Batch 1) |

| AC | Parent | Type | Given / When / Then | Verification |
|---|---|---|---|---|
| AC-078.1 | FR-078 | Negative | **Given** an out-of-stock tagged product in the look panel, **When** the customer views that product, **Then** its individual add action is disabled, and the cart is unchanged if the customer tries to use it. | E2E |
| AC-078.2 | FR-078 | Negative | **Given** an out-of-stock tagged product and at least one in-stock selected product, **When** the customer uses "Add selected items", **Then** the out-of-stock product is not added to the cart. | E2E |
| AC-078.3 | FR-078 | Security | **Given** an out-of-stock tagged product, **When** a request to add it to the cart is sent directly, without using the look panel controls, **Then** the request is refused and the cart is unchanged. *AC basis: PRD proposal (server-side enforcement of DEC-P1-14.1), approved by the owner (2026-12-03).* | Integration |

#### 9.3.3 Selecting and adding items

##### FR-079 — Inline variant selection in the look panel

| Field | Value |
|---|---|
| Statement | The system shall allow the customer to select a tagged product's variant within the look panel, without leaving the look detail page. |
| Tier | MVP (DREG §4.2) |
| Priority | Must — owner-approved (2026-12-03, §1.4). This priority decision is separate from the Batch 1 requirement approval. |
| Basis | DEC-P1-14.2 ("Inline selection in the look panel") |
| Basis status | [DECIDED] |
| Open dependencies | U-6 (colour/size details: colour pre-set to the tagged variant; whether size is required; whether colour changes happen through the PDP) |
| Planned FS | FS-20 |
| Status | **Approved** — owner, 2026-12-03 (Batch 1) |

| AC | Parent | Type | Given / When / Then | Verification |
|---|---|---|---|---|
| AC-079.1 | FR-079 | Positive | **Given** an in-stock tagged product with more than one variant, **When** the customer completes variant selection in the look panel and adds the product, **Then** the cart contains that product in the selected variant and the look detail page is still displayed. | E2E |
| *AC pending — U-6* | FR-079 | — | Whether the colour is pre-set to the tagged variant. | — |
| *AC pending — U-6* | FR-079 | — | Whether a size must be selected before adding. | — |
| *AC pending — U-6* | FR-079 | — | Whether colour changes must be made through the PDP. | — |

##### FR-080 — Add an individual tagged product

| Field | Value |
|---|---|
| Statement | The system shall allow the customer to add an individual tagged product to the cart from the look panel. |
| Tier | MVP (DREG §4.2) |
| Priority | Must — owner-approved (2026-12-03, §1.4). This priority decision is separate from the Batch 1 requirement approval. |
| Basis | DEC-P1-14.3 ("individual add") |
| Basis status | [DECIDED] |
| Open dependencies | U-6 (colour/size details determine when variant selection is complete) |
| Planned FS | FS-20 |
| Status | **Approved** — owner, 2026-12-03 (Batch 1) |

| AC | Parent | Type | Given / When / Then | Verification |
|---|---|---|---|---|
| AC-080.1 | FR-080 | Positive | **Given** an in-stock tagged product whose variant selection is complete, **When** the customer uses its individual add action, **Then** that product in the selected variant is added to the cart and no other tagged product is added. | E2E |
| AC-080.2 | FR-080 | Permission | **Given** a visitor who is not signed in, **When** the visitor adds an in-stock tagged product from the look panel, **Then** the product is added to the cart without a sign-in prompt. *AC basis: DEC-03 (guest checkout) [Approved]. Its application to the look panel was a PRD proposal and was approved by the owner (2026-12-03); that is a PRD approval, not a Decision Register decision.* | E2E |

##### FR-081 — "Add selected items"

| Field | Value |
|---|---|
| Statement | The system shall provide an "Add selected items" action that adds the selected tagged products to the cart in a single action. |
| Tier | MVP (DREG §4.2) |
| Priority | Must — owner-approved (2026-12-03, §1.4). This priority decision is separate from the Batch 1 requirement approval. |
| Basis | DEC-P1-14.3 ("'Add selected items'") |
| Basis status | [DECIDED] |
| Open dependencies | U-6 (colour/size details determine when variant selection is complete). Undecided details not recorded in the register (see §9.3.5 items 2 and 3); proposed to be tracked under U-6 ('Q-10 details'), subject to owner confirmation. |
| Planned FS | FS-20 |
| Status | **Approved** — owner, 2026-12-03 (Batch 1) |

| AC | Parent | Type | Given / When / Then | Verification |
|---|---|---|---|---|
| AC-081.1 | FR-081 | Positive | **Given** two in-stock tagged products are selected with complete variant selection, **When** the customer uses "Add selected items", **Then** both products, in their selected variants, are added to the cart. | E2E |
| AC-081.2 | FR-081 | Boundary | **Given** exactly one in-stock tagged product is selected with complete variant selection, **When** the customer uses "Add selected items", **Then** that product is added to the cart. | E2E |
| *AC pending — Owner confirmation (proposed U-6)* | FR-081 | — | Behaviour when "Add selected items" is used with no item selected. Not an official U-6 item in the approved Decision Register; tracking it under U-6 requires owner confirmation (§9.3.5 item 2). | — |

##### FR-082 — Partial availability: available items are added

| Field | Value |
|---|---|
| Statement | When "Add selected items" is used and one or more selected items are unavailable, the system shall add every selected item that is available. |
| Tier | MVP (DREG §4.2) |
| Priority | Must — owner-approved (2026-12-03, §1.4). This priority decision is separate from the Batch 1 requirement approval. |
| Basis | DEC-P1-14.4 ("Available items are added") |
| Basis status | [DECIDED] |
| Open dependencies | U-6 (all-items-unavailable behaviour). Owner confirmation (not proposed U-6): reserved stock (§9.3.5 item 6). Owner confirmation (not proposed U-6): scope of "unavailable" (§9.3.5 item 7). |
| Planned FS | FS-20 |
| Status | **Approved** — owner, 2026-12-03 (Batch 1) |

| AC | Parent | Type | Given / When / Then | Verification |
|---|---|---|---|---|
| AC-082.1 | FR-082 | Positive | **Given** three tagged products are selected and one of them has become out of stock since it was selected, **When** the customer uses "Add selected items", **Then** the two available products are added to the cart and the unavailable one is not. | E2E; Integration |
| *AC pending — U-6* | FR-082 | — | Behaviour when every selected item, or every tagged item in the look, is unavailable. | — |

##### FR-083 — Added/skipped summary; nothing skipped silently

| Field | Value |
|---|---|
| Statement | When "Add selected items" is used and one or more selected items are not added because they are unavailable, the system shall display a summary that identifies each selected item that was added and each selected item that was skipped. |
| Tier | MVP (DREG §4.2) |
| Priority | Must — owner-approved (2026-12-03, §1.4). This priority decision is separate from the Batch 1 requirement approval. |
| Basis | DEC-P1-14.4 ("clear added/skipped summary; nothing is skipped silently") |
| Basis status | [DECIDED] |
| Open dependencies | U-6 (all-items-unavailable behaviour). Owner confirmation (proposed U-6): feedback when every item is added and skip reasons (§9.3.5 items 4 and 5). Owner confirmation (not proposed U-6): reserved stock (§9.3.5 item 6). Owner confirmation (not proposed U-6): scope of "unavailable" (§9.3.5 item 7). |
| Planned FS | FS-20 |
| Status | **Approved** — owner, 2026-12-03 (Batch 1) |

| AC | Parent | Type | Given / When / Then | Verification |
|---|---|---|---|---|
| AC-083.1 | FR-083 | Positive | **Given** three selected tagged products of which one is unavailable, **When** the customer uses "Add selected items", **Then** a summary is displayed naming the two added products as added and the third as skipped. | E2E |
| AC-083.2 | FR-083 | Negative | **Given** any use of "Add selected items" in which at least one selected item is unavailable, **When** the summary is displayed, **Then** every selected item appears in it as either added or skipped, and no selected item is missing from it. | E2E; Integration |
| AC-083.3 | FR-083 | Failure | **Given** a selected item that cannot be added for a reason other than stock (for example, an error while adding it), **When** the customer uses "Add selected items", **Then** that item is listed as skipped in the summary and the other available items are still added. *AC basis: PRD proposal, approved by the owner (2026-12-03). DEC-P1-14.4 decides partial-availability behaviour; it does not decide how non-stock failures such as system errors are handled, and this criterion is not attributed to it.* | Integration; E2E |
| *AC pending — U-6* | FR-083 | — | Summary content when every selected item is unavailable. | — |

#### 9.3.4 Decided items that are not separate requirements
- **DREG §4.2 MVP scope effect for Shop the Look** sets the tier of every requirement in this section. It has no separate FR.

#### 9.3.5 Ambiguities identified (no requirement created)
These were found while drafting. None is resolved here.
- Item 1 is **not** explicitly recorded as an open item in the approved Decision Register. It concerns DEC-P1-14.1, whose recorded remainder covers only the case where every tagged item is unavailable; the DEC-P1-14.2 remainder (colour pre-set, size required, colour change via the PDP) does not mention stock. Tracking it under U-6 is a **proposal requiring owner confirmation**. Label: Owner confirmation (proposed U-6).
- Items 2 to 5 are **not** explicitly recorded as open items in the approved Decision Register. They concern DEC-P1-14.3 and DEC-P1-14.4, which the register records as [DECIDED] with no remainder. Tracking them under U-6 ("Q-10 details") is a **proposal requiring owner confirmation**; they are not approved U-6 items, and the U-6 entry (§21.1) is unchanged. Label: Owner confirmation (proposed U-6).
- Items 6 and 7 are also not recorded in the register. They are listed for owner decision only; no tracking under U-6 is proposed. Label: Owner confirmation (not proposed U-6).
- No new U-item, including U-20, is created or authorised by this section.

1. **Product-level vs variant-level stock.** DEC-P1-14.1 says "Tagged product out of stock". It does not say whether this means the tagged variant, the selected variant or every variant of the product. ACs here use only the case where no variant has stock.
2. **No item selected.** The behaviour of "Add selected items" with no item selected is not decided.
3. **Selecting an out-of-stock item.** Whether an out-of-stock tagged product can be selected for "Add selected items", and whether it then appears in the summary as skipped, is not decided. FR-078 only guarantees it is not added.
4. **Feedback when every selected item is added.** DEC-P1-14.4 requires the summary for partial availability. The feedback when nothing is skipped is not decided.
5. **Skip reasons.** Whether the summary states why each item was skipped is not decided.
6. **Reserved stock.** DEC-06 reserves stock for 30 minutes during payment. Whether units held by such a reservation count as available when deciding "Out of stock" (FR-077, FR-078) and availability (FR-082, FR-083) is not decided. The owner confirmed on 2026-12-03 (OD-B, §21.3) that this is an owner-confirmation dependency of FR-077, FR-078, FR-082 and FR-083, not proposed for U-6 and not an official U-item. AC-077.2 and AC-082.1 do not depend on the answer when their test data has no reservations.
7. **Scope of "unavailable".** DEC-P1-14.4 concerns availability. Whether a tagged product that is unpublished, removed or otherwise no longer sold counts as unavailable, and how such a product appears in a look, is not decided.

## 10. Business rules and state models
*Placeholder — not yet drafted.*

## 11. Non-functional requirements
*Placeholder — not yet drafted. Every threshold (including LCP, CLS, INP and WCAG 2.2 AA) will be marked **PRD proposal** until the owner explicitly approves it. Values in the Phase 0 testing strategy are not approved thresholds.*

## 12. UX/UI requirements (behavioural)
*Placeholder — not yet drafted. Visual design belongs to Phase 2 (DEC-13, U-11).*

## 13. Data and domain requirements
*Placeholder — not yet drafted. Conceptual only; the schema is designed in Phase 3.*

## 14. Integration requirements
*Placeholder — not yet drafted.*

## 15. Security, privacy and accessibility cross-reference index
*Placeholder — cross-references only, built from the domain sections. Normative requirements are not duplicated here.*

## 16. Error handling and edge cases
*Placeholder — not yet drafted.*

## 17. Acceptance criteria index
*Built from the drafted requirements. Current content: §9.3 Shop the Look (Batch 1). The 26 active criteria in §17.1 were approved by the owner on 2026-12-03 as part of Batch 1. The pending criteria in §17.2 are not approved and have no AC ID.*

### 17.1 Acceptance criteria with IDs

| AC | Parent | Type | Verification | AC basis (if not the parent's) |
|---|---|---|---|---|
| AC-070.1 | FR-070 | Positive | E2E; Inspection | — |
| AC-071.1 | FR-071 | Positive | E2E | — |
| AC-071.2 | FR-071 | Positive | E2E | PRD proposal — owner-approved 2026-12-03 |
| AC-071.3 | FR-071 | Permission | E2E | PRD proposal — owner-approved 2026-12-03 |
| AC-072.1 | FR-072 | Positive | E2E | — |
| AC-072.2 | FR-072 | Negative | E2E | PRD proposal — owner-approved 2026-12-03 |
| AC-073.1 | FR-073 | Positive | E2E | PRD proposal (inherited from FR-073) — owner-approved 2026-12-03 |
| AC-074.1 | FR-074 | — | — | **Withdrawn in draft 0.1**; converted to *AC pending — U-6* (§17.2). ID not reused. |
| AC-074.2 | FR-074 | Accessibility | E2E; Manual | PRD proposal — owner-approved 2026-12-03 |
| AC-075.1 | FR-075 | Positive | E2E | — |
| AC-075.2 | FR-075 | Positive | E2E | PRD proposal — owner-approved 2026-12-03 |
| AC-076.1 | FR-076 | Positive | E2E | — |
| AC-076.2 | FR-076 | Negative | E2E | — |
| AC-077.1 | FR-077 | Positive | E2E | — |
| AC-077.2 | FR-077 | Boundary | Integration; E2E | — |
| AC-078.1 | FR-078 | Negative | E2E | — |
| AC-078.2 | FR-078 | Negative | E2E | — |
| AC-078.3 | FR-078 | Security | Integration | PRD proposal — owner-approved 2026-12-03 |
| AC-079.1 | FR-079 | Positive | E2E | — |
| AC-080.1 | FR-080 | Positive | E2E | — |
| AC-080.2 | FR-080 | Permission | E2E | DEC-03 [Approved]; application to the look panel: PRD proposal — owner-approved 2026-12-03 (a PRD approval, not a register decision) |
| AC-081.1 | FR-081 | Positive | E2E | — |
| AC-081.2 | FR-081 | Boundary | E2E | — |
| AC-082.1 | FR-082 | Positive | E2E; Integration | — |
| AC-083.1 | FR-083 | Positive | E2E | — |
| AC-083.2 | FR-083 | Negative | E2E; Integration | — |
| AC-083.3 | FR-083 | Failure | Integration; E2E | PRD proposal (non-stock failures are not covered by DEC-P1-14.4) — owner-approved 2026-12-03 |

Totals for Batch 1: 26 active criteria with IDs and 1 withdrawn ID (AC-074.1). Criteria whose basis is a PRD proposal: AC-071.2, AC-071.3, AC-072.2, AC-073.1, AC-074.2, AC-075.2, AC-078.3, AC-080.2 (in part) and AC-083.3 (9). Requirements whose basis is a PRD proposal: FR-073 and FR-074 (2). Each of these proposals was individually approved by the owner on 2026-12-03 (§21.3). All 26 active criteria are approved as part of Batch 1.

### 17.2 Pending acceptance criteria (no AC ID)

16 pending criteria in total: 14 pending on official U-6 items (`AC pending — U-6`); 2 Owner confirmation (proposed U-6) (FR-077, FR-081); 0 Owner confirmation (not proposed U-6). None has an AC ID (§2.6).

| Parent | Pending on | Subject |
|---|---|---|
| FR-073 | U-6 | Look panel or add-to-cart in the homepage placement |
| FR-074 | U-6 | A hotspot for every tagged product (depends on the maximum hotspot count; replaces withdrawn AC-074.1) |
| FR-074 | U-6 | Maximum hotspots per look |
| FR-074 | U-6 | Accessible list alternative |
| FR-074 | U-6 | What activating a hotspot does |
| FR-075 | U-6 | Homepage look count |
| FR-075 | U-6 | Which looks appear on the homepage, and their order |
| FR-076 | U-6 | Product tagged in more than one look |
| FR-077 | U-6 | Every tagged item unavailable |
| FR-077 | Owner confirmation (proposed U-6) | Tagged variant out of stock while other variants are in stock. Not an official U-6 item in the approved Decision Register; tracking it under U-6 requires owner confirmation (§9.3.5 item 1). |
| FR-079 | U-6 | Colour pre-set to the tagged variant |
| FR-079 | U-6 | Size required before adding |
| FR-079 | U-6 | Colour changes through the PDP |
| FR-081 | Owner confirmation (proposed U-6) | "Add selected items" with no item selected. Not an official U-6 item in the approved Decision Register; tracking it under U-6 requires owner confirmation (§9.3.5 item 2). |
| FR-082 | U-6 | Every selected or tagged item unavailable |
| FR-083 | U-6 | Summary when every selected item is unavailable |

---

## 18. Dependencies and constraints

These are existing decisions and their recorded consequences. They are constraints on the requirements, not new requirements.

### 18.1 Constraints from approved decisions

| # | Constraint | Source |
|---|---|---|
| C-1 | Production (`main`) stays unchanged until the v2.0 release; one `staging → main` promotion with explicit owner approval. | DEC-01 |
| C-2 | No custom domain. Development continues on existing Vercel URLs. Any purchase needs an evaluation, the annual cost and explicit owner approval. | DEC-04 |
| C-3 | Vercel Hobby only for the non-commercial, labelled demo store. Any commercial deployment needs an eligible commercial plan or a client-owned account. | DEC-14 |
| C-4 | LKR only; English only. | DEC-05, DEC-09 |
| C-5 | PayHere Sandbox is the MVP payment method; Cash on Delivery excluded unless approved through a change request. | DEC-P1-04 |
| C-6 | No real-money Try-On cost without explicit owner approval; no automatic switch to a paid provider; no non-commercial model in a commercial deployment. | DEC-08, ADR-0005 owner ruling |

### 18.1a Proposed constraint (owner confirmation required)

| # | Proposed constraint | Status | Source found |
|---|---|---|---|
| C-7 | No paid service or paid spend without explicit owner approval, programme-wide. | **PRD proposal — owner confirmation required.** Not an approved constraint. | No programme-wide owner decision (DEC) establishes this rule. The closest Phase 0 sources are: (a) a planning statement in the [third-party services comparison](../../docs/plans/v2-third-party-services.md) (note under the document header): "No paid service will be integrated without your explicit approval."; (b) Try-On-specific decisions already covered by C-6 (DEC-08; ADR-0005 owner ruling); (c) the domain purchase gate already covered by C-2 (DEC-04). |

### 18.2 Consequences of DEC-04 remaining deferred

Recorded in [DREG §3.1](decision-register.md#3-dependencies-and-consistency). Resend can deliver only to the owner's verified address. This affects:
- email verification (DEC-P1-05, DEC-P1-06);
- password reset (DEC-P1-07);
- customer email (DEC-P1-10).

Guest checkout does not depend on email (DEC-P1-02). The register states that none of this is a workaround and that all of it becomes fully functional if DEC-04 is approved.

### 18.3 Cross-decision dependencies

Recorded in [DREG §3](decision-register.md#3-dependencies-and-consistency):
- DEC-P1-09 depends on DEC-P1-11 (§3.2).
- The Q-7 security details belong to the Phase 4 security specification (§3.4; U-3).
- Q-8 does not authorise full Try-On implementation (§3.5).
- Q-11 does not authorise editing `specs/README.md` (§3.6).

### 18.4 Phase dependencies

| Later phase | What this PRD depends on from it |
|---|---|
| Phase 2 | Navigation labels and order (U-11); fonts and icons (DEC-13, U-18); visual design |
| Phase 3 | Data model and schema |
| Phase 4 | Q-7 security details and G-c cookie lifetime (U-3); retention schedule (U-14); DEC-15 assessment (U-18) |
| Phase 5 | Try-On feasibility spike (DEC-08); PayHere staging reachability spike (DEC-15) |
| Phase 8 | Google consent-screen production publishing (DEC-P1-08; U-2) |
| Phase 11 | Production delivery of admin-uploaded media (DEC-P1-16; U-7) |

### 18.5 Service constraints
The free-tier limits of Vercel, Neon, Cloudflare R2, Resend and GitHub Actions are recorded in the [third-party services comparison](../../docs/plans/v2-third-party-services.md) and in RISK-06. Any NFR derived from them will be a PRD proposal.

---

## 19. Assumptions and risks

### 19.1 Approved assumptions
A-1 to A-7 are **[DECIDED]** (DEC-P1-22a). Reproduced as recorded in [DREG §2.6](decision-register.md#26-platform-governance-and-privacy):

| ID | Assumption |
|---|---|
| A-1 | Sri Lanka delivery only |
| A-2 | order information always available in the app |
| A-3 | one discount code per order |
| A-4 | campaign video as a static file in `public/` |
| A-5 | Try-On hidden on Kids products (a v2.x safeguard while Kids is deferred) |
| A-6 | PDPA No. 9 of 2022 as privacy reference, not legal advice and no compliance claim |
| A-7 | manual refund and chargeback recording |

No other assumption is approved. Any further assumption raised while drafting will be listed separately as a proposal.

### 19.2 Risks
The [Phase 0 risk register](../../docs/plans/v2-risk-register.md) (RISK-V2-00 v0.2) is the source of record. Risks most relevant to the product requirements:

| ID | Subject | Score (as recorded) | Note for this PRD |
|---|---|---|---|
| RISK-01 | No free, commercially licensed, production-quality try-on API | 20 | Mitigation text predates DEC-P1-13; see Appendix D |
| RISK-02 | Try-on privacy | 15 | Applies only if full Try-On is later approved |
| RISK-03 | PayHere notify can't reach staging | 20 | DEC-15 open (U-18) |
| RISK-05 | Payment state bugs | 15 | |
| RISK-06 | Free-tier limits exceeded or changed | 9 | |
| RISK-07 | Domain required | 12 | DEC-04 deferred (U-1) |
| RISK-08 | Scope too large for one developer | 16 | |
| RISK-10 | Vercel Hobby is non-commercial only | 9 | DEC-14 |
| RISK-16 | Accessibility regressions | 9 | |
| RISK-17 | Inventory oversell | 8 | |

**Proposed risk (not in the risk register):** RISK-22, guest order access security (Q-7: token generation, storage, revocation, rate limiting, cookie signing). Named as "proposed RISK-22" in [DREG §3.4](decision-register.md#3-dependencies-and-consistency). Not added to the Phase 0 risk register.

---

## 20. Deferred and excluded scope
*Placeholder — **Rev 4 pending**.*

Available from approved sources, to be drafted here:
- Moved to v2.x [DECIDED] (DREG §4.1): Newsletter; homepage section-order builder; Staff role; Kids category.
- Full AI Virtual Try-On: Owner-Gated; requires the Phase 5 evaluation and explicit owner approval (DEC-P1-01, DEC-P1-12, DEC-08).

Not yet available or not approved:
- The Step 1 Rev 4 §1.4 "Proposed additions" exclusion list — **Rev 4 pending**, and [OPEN] (U-13). Nothing on it is treated as excluded.
- The Phase 0 feature catalogue §F out-of-scope list — draft source; its status for v2.0 will be presented for confirmation.

---

## 21. Open decisions and unresolved items

### 21.1 Unresolved items U-1 to U-18
Reproduced exactly as recorded in [DREG §5](decision-register.md#5-unresolved-items). These remain unresolved until the owner explicitly decides them.

| # | Item | Status | Expected resolution |
|---|---|---|---|
| U-1 | DEC-04 custom domain | [DEFERRED] (Phase 0) | Before production email or public R2 media |
| U-2 | Google production publishing with a `*.vercel.app` URL | [OPEN] | Phase 4/8 verification |
| U-3 | Q-7 security details and G-c cookie lifetime | [OPEN] | Phase 4 |
| U-4 | Access recovery for unclaimed guest orders after 180 days | [OPEN] | Step 6 / Phase 4 |
| U-5 | Q-8 release-gate rule | [OPEN] | Owner ruling |
| U-6 | Q-10 details: all-items-unavailable behaviour; colour/size details; homepage look count; maximum hotspots; accessible list alternative | [OPEN] | Step 6 / owner ruling |
| U-7 | Q-12 production media delivery | [DEFERRED] | Phase 11 gate |
| U-8 | Q-13 rates, threshold, delivery times, zone mapping | [DEFERRED] | Owner input before Phase 9 |
| U-9 | Q-13 standard-only delivery | [OPEN] | Owner ruling |
| U-10 | Q-14 returns/exchange terms and cancellation rules | [OPEN] | Owner ruling |
| U-11 | Q-15 navigation labels and order | [DEFERRED] | Phase 2 |
| U-12 | Q-17 copy wording, analytics details, PDP eligibility rules | [OPEN] | Later specification |
| U-13 | Rev 4 proposed exclusions list | [OPEN] | Owner ruling |
| U-14 | Q-19 retention schedule and deletion/anonymisation rules | [PROVISIONAL] | Phase 4 |
| U-15 | Q-19 consent-banner conclusion and demo-data notice | [OPEN] | Owner ruling / Phase 4 |
| U-16 | Q-20 v2.0 release-gate items | [OPEN] | Owner ruling |
| U-17 | CR-001 to CR-004 | [OPEN] | Separate authorisation |
| U-18 | DEC-13 fonts and icons; DEC-15 PayHere staging reachability | [OPEN] (Phase 0) | Phase 2; Phase 4/5 |

> **Note on U-6 (clarification only; the U-6 row above is unchanged).** Under DEC-P1-14.5 the following are **[DECIDED]**: four looks in total in the MVP; homepage placement; the `/looks` index and `/looks/[slug]` pages; and PDP "Featured in this look" links. In U-6, "homepage look count" refers only to how many of those four looks are displayed on the homepage, which remains **[OPEN]** (DREG §2.4, DEC-P1-14.5 remainder).

### 21.2 Proposed candidate item (not an official register entry)

| # | Item | Status | Source | Note |
|---|---|---|---|---|
| **U-19 (proposed candidate)** | Size systems: separate size charts for men, women and leather | Proposed — not in DREG; not a decision | [Domain inventory](../../docs/architecture/v2-domain-inventory.md) §3 ("Still open (Phase 1/3)") | Recorded with owner permission (2026-12-03). The inventory also lists kids size charts; Kids is v2.x (DEC-P1-19). Becomes an official item only if the owner adds it to the register. |

### 21.3 Pending inputs for drafting (not decision items)
- **Step 1 Rev 4 content**, to be provided by the owner. It is needed for §7, the MVP membership of the Partial domains in §9, §20 and Appendix B.
- Owner approval of each requirement batch. Approving a batch does not by itself approve the PRD proposals in it; these are separate owner decisions:
  - approval or removal of each requirement whose basis is a PRD proposal (Batch 1: FR-073, FR-074 — **approved 2026-12-03**);
  - approval or removal of each acceptance criterion whose basis is a PRD proposal (Batch 1: AC-071.2, AC-071.3, AC-072.2, AC-073.1, AC-074.2, AC-075.2, AC-078.3, AC-080.2 in part, AC-083.3 — **approved 2026-12-03**).
- **Batch 1 approval recorded 2026-12-03 (owner).** Decision: "Approve Batch 1 with all unresolved U-6 and other pending criteria explicitly retained as open."
  - **Approved:** Batch 1 (§9.3 Shop the Look): FR-070 to FR-083 and the 26 active acceptance criteria in §17.1.
  - **Individually approved PRD proposals:** requirements FR-073 and FR-074; acceptance criteria AC-071.2, AC-071.3, AC-072.2, AC-073.1, AC-074.2, AC-075.2, AC-078.3, AC-080.2 and AC-083.3. Their basis remains "PRD proposal"; the approval is recorded with each item. For AC-080.2, DEC-03 (guest checkout) is an existing decision; the newly approved part is its application to the look panel, which is a PRD approval, not a Decision Register decision. AC-083.3 is an owner-approved PRD proposal and is not attributed to DEC-P1-14.4.
  - **Retained as open (not approved, not resolved):** U-6 [OPEN] and its 14 pending criteria; the 2 pending criteria marked Owner confirmation (proposed U-6) for FR-077 and FR-081; all seven §9.3.5 items with their current classifications; the reserved-stock dependency of FR-077, FR-078, FR-082 and FR-083 (OD-B); and the U-6 association of FR-073 and FR-076 (OD-A), which does not resolve the underlying behaviour. No pending criterion receives an AC ID.
  - **Not affected:** the Must priorities for FR-070 to FR-083 (a separate, earlier decision); AC-074.1 (withdrawn, ID not reused); the Decision Register; and every PRD section outside §9.3 and its §17 and Appendix A entries, which remain draft and unapproved.
- Numbering is not a pending input: the ID scheme and ranges are approved (§2.4). Batch 1 uses FR-070 to FR-083; unused IDs are not reserved and are not a condition of approving any batch.
- **Owner decisions recorded 2026-12-03 (dependency classification only).** These decisions classify dependencies. They do not approve any requirement, acceptance criterion or PRD proposal, do not resolve any U-6 matter, and do not change the Decision Register.
  - **OD-A:** FR-073 and FR-076 remain associated with U-6, and their pending criteria remain `AC pending — U-6`, on the basis of the [OPEN] remainder of DEC-P1-14.5 ("other detailed behaviour") grouped under U-6 (§2.6).
  - **OD-B:** whether units held by the 30-minute stock reservation (DEC-06) count as available is an owner-confirmation dependency of FR-077, FR-078, FR-082 and FR-083, classified "Owner confirmation (not proposed U-6)" (§9.3.5 item 6). It is not an official U-6 item and has no AC ID.
- Owner confirmation of the undecided Shop the Look details in §9.3.5 that are not recorded in the register: items 1 to 5, proposed for U-6 tracking; items 6 and 7, not proposed for U-6 tracking. None of them is an official U-item.

---

## 22. Change control

### 22.1 While this PRD is a draft
Changes are made by new draft versions (0.x) with an entry in the revision history (§1.4). Each version is reviewed by the owner before the next batch begins.

### 22.2 After approval
- Changes to approved requirements follow the change process in [`specs/README.md`](../README.md) §4, using [`_templates/change-request.md`](../_templates/change-request.md): request, impact analysis, owner approval, then the spec update before any code.
- Requirements based on a **[PROVISIONAL]** decision may change without a change request until the decision is finalised, as the register's status labels allow.
- When an open item (U-x) is ruled on, the affected requirements are updated in a new version and its `AC pending` entries receive AC IDs.

### 22.3 Change requests already identified
Reproduced from [DREG §4.3](decision-register.md#43-change-requests-required-later-not-drafted-each-needs-separate-owner-approval). None is drafted; each needs separate owner approval (U-17).

| CR | Subject |
|---|---|
| CR-001 | ID scheme update in `specs/README.md` (DEC-P1-15) |
| CR-002 (candidate) | Phase 0 roadmap and feature catalogue alignment: v2.x moves (newsletter, section builder, Staff role, Kids) and Try-On scope wording under DEC-P1-01 and DEC-P1-12 |
| CR-003 (candidate) | Domain inventory wording "can be linked by verified email", to align with DEC-P1-09 |
| CR-004 (candidate) | Phase 0 checklist still showing approval "pending" after PR #6 merged |

---

## Appendix A — Traceability matrices
*Rows are added with each requirement batch. Current rows: Batch 1 (§9.3 Shop the Look), approved by the owner on 2026-12-03. The approval does not resolve any pending criterion or open dependency recorded here. This appendix is the authoritative Phase 1 traceability matrix; `specs/traceability.md` is not modified.*

**A.1 Forward matrix (requirement-centric).** FS, feature-level and test columns stay blank until those artefacts exist.

| Req | Title | Tier | Basis | Basis status | Open deps | AC IDs | Planned FS | Feature FR | Tests | Status |
|---|---|---|---|---|---|---|---|---|---|---|
| FR-070 | Four looks in the MVP | MVP | DEC-P1-14.5 | [DECIDED] | — | AC-070.1 | FS-20 | | | Approved (owner, 2026-12-03) |
| FR-071 | Looks index page | MVP | DEC-P1-14.5 | [DECIDED] | — | AC-071.1; AC-071.2–.3 (approved proposal) | FS-20 | | | Approved (owner, 2026-12-03) |
| FR-072 | Look detail pages | MVP | DEC-P1-14.5 | [DECIDED] | — | AC-072.1; AC-072.2 (approved proposal) | FS-20 | | | Approved (owner, 2026-12-03) |
| FR-073 | Look panel on the detail page | MVP | PRD proposal | PRD proposal (owner-approved 2026-12-03) | U-6 | AC-073.1 (approved proposal); 1 pending | FS-20 | | | Approved (owner, 2026-12-03) |
| FR-074 | Hotspots on the look image | MVP | PRD proposal | PRD proposal (owner-approved 2026-12-03) | U-6 | AC-074.2 (approved proposal); AC-074.1 withdrawn; 4 pending | FS-20 | | | Approved (owner, 2026-12-03) |
| FR-075 | Homepage placement | MVP | DEC-P1-14.5 | [DECIDED] | U-6 | AC-075.1; AC-075.2 (approved proposal); 2 pending | FS-20; FS-02 | | | Approved (owner, 2026-12-03) |
| FR-076 | PDP "Featured in this look" link | MVP | DEC-P1-14.5 | [DECIDED] | U-6 | AC-076.1–.2; 1 pending | FS-20; FS-04 | | | Approved (owner, 2026-12-03) |
| FR-077 | Out-of-stock hotspot remains visible | MVP | DEC-P1-14.1 | [DECIDED] | U-6; Owner confirmation (proposed U-6: item 1); Owner confirmation (not proposed U-6: item 6) | AC-077.1–.2; 2 pending | FS-20 | | | Approved (owner, 2026-12-03) |
| FR-078 | Adding an out-of-stock tagged product is disabled | MVP | DEC-P1-14.1 | [DECIDED] | Owner confirmation (proposed U-6: item 1); Owner confirmation (not proposed U-6: item 6) | AC-078.1–.2; AC-078.3 (approved proposal) | FS-20 | | | Approved (owner, 2026-12-03) |
| FR-079 | Inline variant selection in the look panel | MVP | DEC-P1-14.2 | [DECIDED] | U-6 | AC-079.1; 3 pending | FS-20 | | | Approved (owner, 2026-12-03) |
| FR-080 | Add an individual tagged product | MVP | DEC-P1-14.3 | [DECIDED] | U-6 | AC-080.1; AC-080.2 (partly approved proposal) | FS-20 | | | Approved (owner, 2026-12-03) |
| FR-081 | "Add selected items" | MVP | DEC-P1-14.3 | [DECIDED] | U-6; Owner confirmation (proposed U-6: items 2, 3) | AC-081.1–.2; 1 pending | FS-20 | | | Approved (owner, 2026-12-03) |
| FR-082 | Partial availability: available items are added | MVP | DEC-P1-14.4 | [DECIDED] | U-6; Owner confirmation (not proposed U-6: item 6); Owner confirmation (not proposed U-6: item 7) | AC-082.1; 1 pending | FS-20 | | | Approved (owner, 2026-12-03) |
| FR-083 | Added/skipped summary; nothing skipped silently | MVP | DEC-P1-14.4 | [DECIDED] | U-6; Owner confirmation (proposed U-6: items 4, 5); Owner confirmation (not proposed U-6: item 6); Owner confirmation (not proposed U-6: item 7) | AC-083.1–.2; AC-083.3 (approved proposal); 1 pending | FS-20 | | | Approved (owner, 2026-12-03) |

**A.2 Decision coverage matrix.** Every decision maps to the requirements that implement it, or to "Constraint, no FR" or "Deferred, no FR".

| Decision | Status | Implemented by | Note |
|---|---|---|---|
| DEC-P1-14.1 | [DECIDED]; remainder [OPEN] | FR-077, FR-078 | Remainder (every tagged item unavailable) is pending under U-6. Product-level vs variant-level stock (§9.3.5 item 1, proposed U-6) and reserved stock (§9.3.5 item 6, not proposed U-6; OD-B) are not recorded in the register and are not official U-6 items. FR-074 (a hotspot for every tagged product) is an owner-approved PRD proposal (2026-12-03), not an implementation of this decision. |
| DEC-P1-14.2 | [DECIDED]; remainder [OPEN] | FR-079 | Remainder (colour/size details) is pending under U-6 |
| DEC-P1-14.3 | [DECIDED] | FR-080, FR-081 | No remainder recorded. §9.3.5 items 2 and 3 await owner confirmation. |
| DEC-P1-14.4 | [DECIDED] | FR-082, FR-083 | No remainder recorded. §9.3.5 items 4 and 5 (proposed U-6) and items 6 (reserved stock; OD-B) and 7 (not proposed U-6) await owner confirmation; none is an official U-6 item. AC-083.3 (non-stock failures) is an owner-approved PRD proposal (2026-12-03), not part of this decision. |
| DEC-P1-14.5 | [DECIDED]; remainder [OPEN] | FR-070, FR-071, FR-072, FR-075, FR-076 | Remainder (homepage look count, maximum hotspots, accessible list alternative, other detailed behaviour) is pending under U-6. Via "other detailed behaviour", FR-073 (an owner-approved PRD proposal) and FR-076 are associated with U-6 (OD-A); the underlying behaviour remains open. |
| DREG §4.2 (Shop the Look scope effect) | [DECIDED] | Tier of FR-070 to FR-083 | Constraint, no FR |
| DEC-03 | Approved (Phase 0) | AC-080.2 (partial support only) | Guest use of the look panel was a PRD proposal, approved by the owner on 2026-12-03 (a PRD approval, not a register decision) |

**A.3 Open-item impact matrix.**

| Item | Status (as recorded) | Affected FR/NFR | Pending ACs | Blocks FS / phase |
|---|---|---|---|---|
| U-6 | [OPEN] | FR-073, FR-074, FR-075, FR-076, FR-077, FR-079, FR-080, FR-081, FR-082, FR-083 | 14 (see §17.2) | FS-20 detailed specification; expected resolution "Step 6 / owner ruling" |

## Appendix B — Commercial-readiness checklist
*Placeholder — **Rev 4 pending**.* DEC-P1-24 [DECIDED] keeps the checklist as a PRD appendix and requires it before any commercial deployment. Its content comes from Step 1 Rev 4 and is not reconstructed here. Which items are v2.0 release-gate items is [OPEN] (U-16).

---

## Appendix C — Glossary

| Term | Meaning in this PRD | Source |
|---|---|---|
| **MVP** | The minimum approved feature scope targeted for the v2.0 demo release. Using this term does not resolve U-16 and does not approve any v2.0 release gate. | Owner convention, 2026-12-03 |
| **v2.x** | A later release after v2.0. Items the register has moved to v2.x are listed in DREG §4.1. Full tier definition: **Rev 4 pending**. | DREG §4.1; Rev 4 |
| **Owner-Gated Feature** | Used in the register for full Try-On: "Owner-Gated Feature — Timing TBD". Full tier definition: **Rev 4 pending**. | DREG §1; Rev 4 |
| **v2.0 demo release** | The release of VÉRON 2.0 as a non-commercial, labelled demo store, promoted `staging → main` once with explicit owner approval. | DEC-01, DEC-14 |
| **Look** | A Shop the Look editorial composition. Distinct from a catalogue Collection. | DREG terminology note |
| **Collection** | The catalogue Collection entity (for example New In). | DREG terminology note; DEC-P1-19 |
| **Edits** | Part of the approved VÉRON category structure. | DEC-P1-19 |
| **Hotspot** | A tagged product position on a look image. | DEC-P1-14.1 |
| **Honest unavailable state** | The Try-On state shown when the feature is not available. It never shows fabricated or composited result imagery. | DEC-P1-01; ADR-0005 no-fake rule |
| **Entry-point visibility flag** | The only Try-On configuration in the MVP; it controls whether the approved entry points are visible. | DEC-P1-13 |
| **G-a secret link** | The approved primary mechanism for accessing a guest order: a secret link to that order. Its security details are [OPEN] and belong to Phase 4 (U-3). | DEC-P1-11 |
| **G-c device cookie** | The approved same-device cookie access mechanism: a same-device convenience for accessing a guest order. Its security details are [OPEN] and belong to Phase 4 (U-3). | DEC-P1-11 |
| **Claim (C) / link (D)** | C: a signed-in user claims a guest order by opening its secret link and confirming. D: a guest signs in or registers on the confirmation page and that order is linked. | DEC-P1-09 |
| **Outbox** | The record where every transactional email is written; delivery is attempted only where the provider permits. | DEC-P1-10 |
| **PayHere Sandbox** | The PayHere test environment; the MVP payment method. | DEC-P1-04 |
| **Unverified account** | An email/password account whose email is not verified; it receives no session. | DEC-P1-05, DEC-P1-06 |
| **Portfolio reviewer** | A person reviewing VÉRON as a portfolio piece; sees the admin area only through a recorded walkthrough and screenshots. | DEC-P1-20 |
| **Basis** | The source a requirement relies on (§2.3). | This PRD |
| **Phase 0 direction (approved in principle)** | Basis label for architectural direction from ADR-0001, ADR-0002, ADR-0004, ADR-0006 and ARCH-V2-00. | Owner, 2026-12-03 |
| **PRD proposal** | Basis label for a requirement not covered by an approved decision; not approved until the owner approves it. | Owner, 2026-12-03 |
| **AC pending — U-x** | A placeholder for an acceptance criterion whose outcome depends on an unresolved matter recorded in the Decision Register under U-x; it has no AC ID. | This PRD (§2.6) |
| **Owner confirmation (proposed U-x / not proposed U-x)** | Marks an undecided detail that the Decision Register does not record. It is not an official U-item. "Proposed U-x" means tracking under U-x is proposed, subject to owner confirmation; "not proposed U-x" means it is not. A pending criterion with this label has no AC ID. | This PRD (§2.6) |
| **Rev 4 pending** | Marks content that depends on Step 1 Rev 4, which is not yet available. | This PRD (§2.7) |
| **DREG** | The Phase 1 Decision Register, DREG-V2-01. | — |

---

## Appendix D — Phase 0 alignment notes

Where a Phase 0 document differs from the approved register, the register governs (§2.1). These notes are for information only. **No Phase 0 document has been changed.** Corrections need the change requests listed in §22.3.

| # | Phase 0 source | Phase 0 content | Governing decision | Related CR |
|---|---|---|---|---|
| D-1 | [`specs/README.md`](../README.md) §1–2; [`_templates/feature-spec.md`](../_templates/feature-spec.md) ("Traces to PR-xxx"); [`specs/traceability.md`](../traceability.md) (PR column) | `PR-###` identifier scheme | DEC-P1-15 | CR-001 |
| D-2 | [Roadmap](../../docs/plans/v2-roadmap.md) Phase 1 row and §4 | "PR-/NFR- ids"; "policies: … returns"; "final catalogue" | DEC-P1-15; U-10 [OPEN] | CR-001, CR-002 (candidate) |
| D-3 | [Feature catalogue](../../docs/plans/v2-feature-catalogue.md) FS-01; [domain inventory](../../docs/architecture/v2-domain-inventory.md) Category | Kids in navigation and the category tree | DEC-P1-19 (Kids moves to v2.x) | CR-002 (candidate) |
| D-4 | Feature catalogue FS-02 and FS-23; domain inventory NewsletterSubscriber | Newsletter; admin-managed homepage sections | DEC-P1-22b (newsletter and section-order builder move to v2.x) | CR-002 (candidate) |
| D-5 | Feature catalogue FS-21; domain inventory TryOnJob and TryOnAsset; [architecture](../../docs/architecture/v2-target-architecture.md) §1.1 (`api/tryon/*`), §2.4 (private bucket), §2.5 (multi-value `TRYON_PROVIDER`); [risk register](../../docs/plans/v2-risk-register.md) RISK-01 mitigation; roadmap Phase 12 ("provider adapter(s)"); [testing strategy](../../docs/plans/v2-testing-strategy.md) journey 8 | Try-On upload flow, provider abstraction and personal-image infrastructure in v2 scope | DEC-P1-01, DEC-P1-12, DEC-P1-13 (MVP: entry points, honest unavailable state and a visibility flag only) | CR-002 (candidate) |
| D-6 | [ADR-0005](../../docs/decisions/ADR-0005-virtual-try-on-provider.md) decision point 1 (approved) | Provider-agnostic module | Not contradictory: it applies only if full Try-On is later approved (DEC-P1-12). DEC-P1-13 governs the MVP. | — |
| D-7 | Architecture §1.1 | Route `look/[slug]` | DEC-P1-14.5: `/looks` and `/looks/[slug]` | CR-002 (candidate) |
| D-8 | Feature catalogue FS-04 and FS-20 | "Complete the look" | DEC-P1-14.5: PDP "Featured in this look" links | CR-002 (candidate) |
| D-9 | Feature catalogue FS-15 and FS-11 | Free-shipping threshold; shipping method choice | U-8 [DEFERRED]; U-9 [OPEN] | CR-002 (candidate) |
| D-10 | Feature catalogue FS-12 | "Cancellation rules" | U-10 [OPEN] | — |
| D-11 | Domain inventory §3 | Guest orders "can be linked to a newly created account by verified email" | DEC-P1-09 (automatic linking by email match not approved) | CR-003 (candidate) |
| D-12 | [Phase 0 checklist](../../docs/plans/v2-phase-00-checklist.md) | Approval shown as "pending" | PR #6 merged | CR-004 (candidate) |
| D-13 | [`specs/CHANGELOG.md`](../CHANGELOG.md) | SDD 0.1.0 approval shown as `_pending_` | — | Noted only |
| D-14 | Testing strategy journey 3 | Register → verify email works end to end | DREG §3.1: on deployed environments only the owner's address can complete verification | Noted for the Phase 5 test plan |
| D-15 | Testing strategy §2 (Performance) | LCP ≤ 2.5 s, CLS ≤ 0.1, INP ≤ 200 ms | Not approved thresholds; any NFR using them is a PRD proposal (§2.3) | — |
