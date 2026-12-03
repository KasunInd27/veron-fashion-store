# VÉRON 2.0 — Product Requirements Document (PRD)

| | |
|---|---|
| **Document ID** | PRD-V2-01 |
| **Version** | 0.7 |
| **Status** | Draft. The skeleton baseline and **Batch 1 (§9.3 Shop the Look, FR-070 to FR-083) are owner-approved** (Batch 1 on 2026-12-03, §21.3). **Batch 2 (§9.4 Try-On entry points, FR-090 to FR-097)** is recorded from the owner-approved Revision 3 proposal (2026-12-03, §21.3): its eight requirements and 23 of its acceptance criteria remain **Proposed**; only AC-092.2, AC-096.3 and the Must priorities of FR-090 to FR-097 are owner-approved. All other sections are draft, incomplete or placeholders and are not approved. **Batch 3 (§9.5 Identity and accounts, FR-100 to FR-109; §9.10 Transactional email and outbox, FR-110 to FR-116) is owner-approved** (2026-12-03, §21.3): all 17 requirements and all 39 identified acceptance criteria are **Approved**, every Batch 3 requirement remains Tier: Rev 4 pending with no priority, and its 22 pending criteria remain open. Batch 1's pending criteria, U-6 matters and owner-confirmation items, and Batch 2's U-12 pending criteria, remain open. |
| **Date** | 2026-12-03 |
| **Phase** | Phase 1 — Product Requirements, Step 3 (skeleton) and Step 4 (requirements drafting) |
| **Authoritative source** | [Phase 1 Decision Register](decision-register.md) (DREG-V2-01) v1.0, approved 2026-12-02 |
| **Related** | [Phase 0 decision log](../../docs/decisions/README.md) · [Feature catalogue (draft)](../../docs/plans/v2-feature-catalogue.md) · [Domain inventory](../../docs/architecture/v2-domain-inventory.md) · [Target architecture](../../docs/architecture/v2-target-architecture.md) · [Risk register](../../docs/plans/v2-risk-register.md) · [SDD process](../README.md) |
| **Pending input** | Phase 1 Step 1 proposal Rev 4 (approved 2026-12-02) is not yet in the repository. Every section that depends on it is marked **Rev 4 pending**. |

> **Draft notice.** This version contains the document framework, the decision baseline, dependencies, assumptions and risks, open items, change control, the glossary and the Phase 0 alignment notes, which together form the owner-approved skeleton baseline. It also contains **Batch 1: the Shop the Look functional requirements (§9.3)**, with their entries in §17 and Appendix A. **Batch 1 was approved by the owner on 2026-12-03** (§21.3), including FR-073 and FR-074 and the nine proposal-based acceptance criteria, each approved individually. That approval does not resolve Batch 1's pending criteria, U-6 matters or owner-confirmation items, which remain open. Version 0.6 adds **Batch 2: the Try-On entry-point and honest-unavailable-state requirements (§9.4)**, with their entries in §17, §21.3 and Appendices A and D. Batch 2's requirements FR-090 to FR-097 and 23 of its 25 acceptance criteria are **Proposed** and not approved; AC-092.2 and AC-096.3 and the Must priorities of FR-090 to FR-097 are owner-approved, and U-12 and U-5 remain open. Version 0.7 adds **Batch 3: the Identity and accounts requirements (§9.5) and the Transactional email and outbox requirements (§9.10)**, with their entries in §17, §21.3 and Appendix A. **Batch 3 was approved by the owner on 2026-12-03** (§21.3): FR-100 to FR-116 and all 39 identified acceptance criteria are Approved. That approval does not resolve Batch 3's 22 pending criteria, its provisional 7-day period, its configuration values or its tier (Rev 4 pending, no priority), which remain open. The PRD as a whole remains a **Draft**: no other functional or non-functional requirement has been drafted, and nothing else in this document approves a requirement, a scope tier, an exclusion or a release gate.

## Contents

1. [Document control](#1-document-control)
2. [How to read this PRD](#2-how-to-read-this-prd)
3. [Decision baseline](#3-decision-baseline)
4. [Executive summary and product vision](#4-executive-summary-and-product-vision) — *placeholder*
5. [Problem statement and objectives](#5-problem-statement-and-objectives) — *placeholder*
6. [Target users and personas](#6-target-users-and-personas) — *placeholder*
7. [Product scope and release tiers](#7-product-scope-and-release-tiers) — *placeholder, Rev 4 pending*
8. [Key user journeys](#8-key-user-journeys) — *placeholder*
9. [Functional requirements](#9-functional-requirements) — *partially drafted: §9.3 Shop the Look (Batch 1, owner-approved 2026-12-03); §9.4 Try-On entry points (Batch 2, proposed); §9.5 Identity and accounts and §9.10 Transactional email and outbox (Batch 3, owner-approved 2026-12-03); other sections placeholders*
10. [Business rules and state models](#10-business-rules-and-state-models) — *placeholder*
11. [Non-functional requirements](#11-non-functional-requirements) — *placeholder*
12. [UX/UI requirements (behavioural)](#12-uxui-requirements-behavioural) — *placeholder*
13. [Data and domain requirements](#13-data-and-domain-requirements) — *placeholder*
14. [Integration requirements](#14-integration-requirements) — *placeholder*
15. [Security, privacy and accessibility cross-reference index](#15-security-privacy-and-accessibility-cross-reference-index) — *placeholder*
16. [Error handling and edge cases](#16-error-handling-and-edge-cases) — *placeholder*
17. [Acceptance criteria index](#17-acceptance-criteria-index) — *Batch 1 entries (owner-approved 2026-12-03); Batch 2 entries (2 approved, 23 proposed); Batch 3 entries (owner-approved 2026-12-03)*
18. [Dependencies and constraints](#18-dependencies-and-constraints)
19. [Assumptions and risks](#19-assumptions-and-risks)
20. [Deferred and excluded scope](#20-deferred-and-excluded-scope) — *placeholder, Rev 4 pending*
21. [Open decisions and unresolved items](#21-open-decisions-and-unresolved-items)
22. [Change control](#22-change-control)
- [Appendix A — Traceability matrices](#appendix-a--traceability-matrices) — *Batch 1 entries (owner-approved 2026-12-03); Batch 2 entries (proposed); Batch 3 entries (owner-approved 2026-12-03)*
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
| 0.6 | 2026-12-03 | New draft version (§22.1). Adds **Batch 2** (§9.4 Try-On entry points and honest unavailable state) from the owner-approved Batch 2 proposal Revision 3: FR-090 to FR-097 (**Proposed**), 25 acceptance criteria (AC-092.2 and AC-096.3 **Approved**; 23 **Proposed**) and 8 pending criteria under U-12 (§17). Records the owner's PRD-level decisions OD-C to OD-I, the separate clarification R-1, and decisions Q-B, Q-C and Q-D (§21.3). Records the owner-approved priority **Must** for FR-090 to FR-097 (§2.5). Adds Appendix A entries for Batch 2 and Appendix D alignment issues D-16 and D-17. The Decision Register stays at v1.0, unchanged. U-12 and U-5 remain [OPEN]. Batch 1 content is unchanged. | Revision 3 proposal, OD-C to OD-I, R-1, Q-B to Q-D, AC-092.2, AC-096.3 and the Must priorities: owner (2026-12-03). FR-090 to FR-097 and the 23 Proposed criteria: not approved. Overall PRD: Draft. |
| 0.7 | 2026-12-03 | New draft version (§22.1). Adds **Batch 3** from the owner-approved Batch 3 proposal (Revision 4, corrected and reconciled): §9.5 Identity and accounts (FR-100 to FR-109, 24 acceptance criteria) and §9.10 Transactional email and outbox (FR-110 to FR-116, 15 acceptance criteria). All 17 requirements and all 39 identified acceptance criteria are **Approved**. Adds 22 pending criteria (P-01 to P-22), which remain open with no AC ID (§17.2). Records the Batch 3 decisions D-0 to D-9, the two accepted corrections (AC-103.1, AC-105.1), the FR-by-FR review approvals and conditions, and the historical notes on D-4 and D-8 (§21.3). Adds Appendix A entries for Batch 3; no Appendix D entries. Every Batch 3 requirement is Tier: Rev 4 pending with no priority. The Decision Register stays at v1.0, unchanged. Batch 1 and Batch 2 content is unchanged. | Batch 3 requirements and acceptance criteria, D-0 to D-9, the accepted corrections and the FR-by-FR review: owner (2026-12-03). Pending criteria, U-1, U-2, U-14, configuration values and tier: not decided. Overall PRD: Draft. |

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
| Priority | MoSCoW. This is a **PRD drafting convention**, not a previously approved product decision; every priority assigned in this PRD is subject to owner approval with its batch. Assigned only where MVP membership is established by an approved source; **never assigned to an item whose MVP membership is Rev 4 pending**. A priority the owner has explicitly approved is marked "owner-approved priority only"; that approval covers the priority alone and does not approve the requirement. Approved so far: Must for FR-070 to FR-083 (2026-12-03, §1.4); Must for FR-090 to FR-097 (2026-12-03, §1.4, version 0.6). |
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
*Partially drafted. §9.3 Shop the Look (Batch 1) was approved by the owner on 2026-12-03; its pending criteria and open dependencies remain open. §9.4 Try-On entry points (Batch 2) is drafted; its requirements are Proposed and not approved (§21.3). §9.5 Identity and accounts and §9.10 Transactional email and outbox (Batch 3) were approved by the owner on 2026-12-03; their pending criteria, provisional values, configuration values and tier remain open. All other sections are not yet drafted and nothing in them is approved. Planned domain sections:*

| Section | Domain | Source readiness |
|---|---|---|
| 9.1 | Storefront shell, navigation and content pages | Partial — Rev 4 pending for MVP membership |
| 9.2 | Catalogue, product page and search | Partial — Rev 4 pending for MVP membership |
| 9.3 | Shop the Look | **Approved (Batch 1, owner, 2026-12-03)**; open remainders under U-6 and details awaiting owner confirmation (§9.3.5) remain open |
| 9.4 | Try-On entry points and honest unavailable state | **Drafted (Batch 2, proposed); not approved.** AC-092.2, AC-096.3 and the Must priorities are owner-approved; U-12 pending criteria remain open |
| 9.5 | Identity and accounts | Drafted (Batch 3); tier Rev 4 pending. All 17 FRs and 39 criteria Approved; 22 criteria pending. This section: FR-100 to FR-109, 24 criteria, 18 pending |
| 9.6 | Cart and wishlist | Partial — Rev 4 pending for MVP membership |
| 9.7 | Checkout, pricing, discounts and shipping | Partial — Rev 4 pending for discount scope |
| 9.8 | Orders, guest order access and linking | Approved sources available |
| 9.9 | Payments (PayHere Sandbox) | Approved sources available for the decided core |
| 9.10 | Transactional email and outbox | Drafted (Batch 3); tier Rev 4 pending. All 17 FRs and 39 criteria Approved; 22 criteria pending. This section: FR-110 to FR-116, 15 criteria, 4 pending |
| 9.11 | Administration | Partial — Rev 4 pending for the MVP capability set |
| 9.12 | Demo labelling, legal and privacy pages | Partial |

### 9.3 Shop the Look

**Batch 1 — approved by the owner on 2026-12-03 (§21.3).** The approval covers FR-070 to FR-083 and their 26 active acceptance criteria, including the individually approved PRD proposals FR-073 and FR-074 and the nine proposal-based acceptance criteria. It does **not** resolve any pending criterion, U-6 matter or §9.3.5 item: those remain open and unapproved, and pending criteria have no AC ID. AC-074.1 remains withdrawn.

Sources: DEC-P1-14.1 to DEC-P1-14.5 ([DREG §2.4](decision-register.md#24-catalogue-and-merchandising)) and the Shop the Look MVP scope effects in [DREG §4.2](decision-register.md#42-mvp-scope-effects-decided). Undecided remainders recorded in the register are tracked under U-6 (§21.1). Undecided details that the register does not record are listed in §9.3.5: items 1 to 5 are proposed for tracking under U-6, subject to owner confirmation ("Owner confirmation (proposed U-6)"); items 6 and 7 need owner confirmation only and are not proposed for U-6 tracking ("Owner confirmation (not proposed U-6)"). None of them is an official U-6 item.

Conventions used in this section:
- **Numbering:** the identifier scheme (DEC-P1-15) and the FR and NFR ranges (§2.4) are approved. Batch 1 uses FR-070 to FR-083. §2.4 allows domain numbering blocks but sets no block sizes; no unused IDs are reserved for this section, and FR-084 to FR-089 remain unassigned and are not reserved. Batch 2 uses FR-090 to FR-097 (§9.4). Defining block boundaries is optional and is not a condition of approving Batch 1.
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

### 9.4 Try-On entry points and honest unavailable state

**Batch 2 — Proposed; not approved.** Recorded from the owner-approved Batch 2 proposal Revision 3 (2026-12-03, §21.3). Requirements FR-090 to FR-097 are **Proposed**. Of the 25 acceptance criteria, **AC-092.2 and AC-096.3 are Approved** (owner, 2026-12-03) and the other 23 are **Proposed**. The 8 pending criteria (U-12) have no AC ID. The owner-approved priority **Must** applies to priority only and does not approve any requirement.

Sources: DEC-P1-01 and the Rev 4 tier ruling ([DREG §1](decision-register.md#1-decisions-already-in-force-not-reopened)); DEC-P1-12, DEC-P1-13 and DEC-P1-21 ([DREG §2.3](decision-register.md#23-ai-virtual-try-on)); the ADR-0005 no-fake rule, which continues to apply as a Phase 0 decision (DREG §2.3); DEC-10 (Phase 0 decision log); A-5 (DEC-P1-22a); and the Try-On MVP scope effect in [DREG §4.2](decision-register.md#42-mvp-scope-effects-decided). The owner's PRD-level decisions OD-C to OD-I and the clarification R-1 are recorded in §21.3; they are not Decision Register entries, and the Decision Register remains at v1.0.

Conventions used in this section:
- **Numbering:** Batch 2 uses FR-090 to FR-097 (owner decision Q1, §21.3). FR-084 to FR-089 remain unassigned and are not reserved.
- **Tier:** Try-On entry points are MVP under DREG §4.2 [DECIDED].
- **Priority:** the owner approved the priority **Must** for FR-090 to FR-097 on 2026-12-03 (§1.4). This approves the priority only, not the requirements.
- **AC basis:** an acceptance criterion has the same basis as its parent requirement unless its row says otherwise. A criterion that applies an owner decision OD-x or the clarification R-1 has the basis "PRD proposal, implements OD-x (§21.3)" or "PRD proposal, implements R-1 (§21.3)". This keeps the three kinds of basis in §2.3; the OD or R-1 reference records which owner decision the criterion applies, and the criterion remains Proposed until the owner approves its wording.
- **Terms:** the *flag* is the entry-point visibility flag (FR-090). A *pre-click notice* is the disclosure, shown at an entry point before it is activated, that Virtual Try-On is currently unavailable (OD-F). *Eligible* means eligible under the PDP eligibility rules, which are [OPEN] under U-12; this section sets no eligibility rule.

#### 9.4.1 Visibility flag

##### FR-090 — Entry-point visibility flag

| Field | Value |
|---|---|
| Statement | The system shall provide one configuration flag that controls whether the approved Try-On entry points are visible. |
| Tier | MVP (DREG §4.2) |
| Priority | Must — owner-approved (2026-12-03, §1.4). This approves the priority only, not the requirement. |
| Basis | DEC-P1-13 ("Only a configuration flag controlling entry-point visibility"). Applies OD-C (§21.3). |
| Basis status | [DECIDED] |
| Open dependencies | — |
| Planned FS | FS-21 |
| Status | **Proposed** — not approved |

| AC | Parent | Status | Type | Given / When / Then | Verification |
|---|---|---|---|---|---|
| AC-090.1 | FR-090 | Proposed | Negative | **Given** the flag is disabled, **When** a customer opens the homepage, **Then** hero slide 2 is not displayed. *AC basis: PRD proposal, implements OD-C (§21.3).* | E2E |
| AC-090.2 | FR-090 | Proposed | Negative | **Given** the flag is disabled, **When** a customer opens an eligible product's PDP, **Then** no Try-On link is shown. | E2E |
| AC-090.3 | FR-090 | Proposed | Positive | **Given** the MVP configuration, **When** the Try-On settings are inspected, **Then** the visibility flag is the only Try-On setting, and no setting selects a provider. | Inspection |
| AC-090.4 | FR-090 | Proposed | Negative | **Given** the flag is disabled, **When** a customer requests `/try-on`, **Then** a not-found page is displayed with HTTP status 404 and no Try-On content. *AC basis: PRD proposal, implements OD-C (§21.3).* | E2E |

#### 9.4.2 Approved placements

##### FR-091 — Homepage hero slide 2

| Field | Value |
|---|---|
| Statement | When the flag is enabled, the system shall display homepage hero slide 2 with a Try-On entry point that navigates to `/try-on`. |
| Tier | MVP (DREG §4.2) |
| Priority | Must — owner-approved (2026-12-03, §1.4). This approves the priority only, not the requirement. |
| Basis | DEC-P1-21 (approved placement 1: "homepage hero slide 2"). Applies OD-F, OD-I and R-1 (§21.3). |
| Basis status | [DECIDED] |
| Open dependencies | U-12 (exact copy; analytics tracking). Assumes a homepage hero carousel, whose MVP membership is Rev 4 pending (§9.1; Appendix D, D-16). |
| Planned FS | FS-21; FS-02 |
| Status | **Proposed** — not approved |

| AC | Parent | Status | Type | Given / When / Then | Verification |
|---|---|---|---|---|---|
| AC-091.1 | FR-091 | Proposed | Positive | **Given** the flag is enabled, **When** a customer views hero slide 2, **Then** a Try-On entry point is shown on it. | E2E |
| AC-091.2 | FR-091 | Proposed | Positive | **Given** the hero slide 2 entry point is shown, **When** the customer activates it, **Then** the `/try-on` page is displayed with the honest unavailable message. *AC basis: PRD proposal, implements R-1 (§21.3).* | E2E |
| AC-091.3 | FR-091 | Proposed | Positive | **Given** the flag is enabled, **When** hero slide 2 is displayed and before the entry point is activated, **Then** the slide states that Virtual Try-On is currently unavailable. *AC basis: PRD proposal, implements OD-F (§21.3).* | E2E; Manual |
| AC-091.4 | FR-091 | Proposed | Negative | **Given** hero slide 2 is displayed, **When** its image and text are reviewed, **Then** nothing presents the image as AI-generated Try-On output or as a real transformation of a person. *AC basis: PRD proposal, implements OD-I (§21.3), with the ADR-0005 no-fake rule.* | Manual; Inspection |
| *AC pending — U-12* | FR-091 | — | — | Exact wording of the entry point and its pre-click notice. | — |
| *AC pending — U-12* | FR-091 | — | — | Analytics tracking. | — |

##### FR-092 — `/try-on` page

| Field | Value |
|---|---|
| Statement | When the flag is enabled, the system shall provide a page at `/try-on` that contains both the Try-On information content and the honest unavailable message. |
| Tier | MVP (DREG §4.2) |
| Priority | Must — owner-approved (2026-12-03, §1.4). This approves the priority only, not the requirement. |
| Basis | DEC-P1-21 (approved placement 2: "`/try-on` information page"). Applies OD-D (§21.3). |
| Basis status | [DECIDED] |
| Open dependencies | U-12 (exact copy; analytics tracking) |
| Planned FS | FS-21 |
| Status | **Proposed** — not approved |

| AC | Parent | Status | Type | Given / When / Then | Verification |
|---|---|---|---|---|---|
| AC-092.1 | FR-092 | Proposed | Positive | **Given** the flag is enabled, **When** a customer requests `/try-on`, **Then** the Try-On page with its information content is displayed with HTTP status 200. | E2E |
| AC-092.2 | FR-092 | **Approved** — owner, 2026-12-03 | Permission | **Given** a visitor who is not signed in, **When** they request `/try-on`, **Then** the page is displayed without a sign-in prompt. *AC basis: PRD proposal, approved by the owner (2026-12-03).* | E2E |
| AC-092.3 | FR-092 | Proposed | Negative | **Given** the flag is enabled, **When** a customer requests `/try-on`, **Then** the page is served at `/try-on` without any redirect, and no separate unavailable page exists. *AC basis: PRD proposal, implements OD-D (§21.3).* | E2E; Inspection |
| *AC pending — U-12* | FR-092 | — | — | Exact wording of the information content. | — |
| *AC pending — U-12* | FR-092 | — | — | Analytics tracking. | — |

##### FR-093 — PDP secondary link

| Field | Value |
|---|---|
| Statement | When the flag is enabled, the system shall display a secondary Try-On link that navigates to `/try-on` on the PDP of each eligible adult-garment product, whatever its stock level. |
| Tier | MVP (DREG §4.2) |
| Priority | Must — owner-approved (2026-12-03, §1.4). This approves the priority only, not the requirement. |
| Basis | DEC-P1-21 (approved placement 3: "secondary link on eligible adult-garment PDPs"). Applies OD-F, OD-G and R-1 (§21.3). |
| Basis status | [DECIDED]; the PDP eligibility rules are [OPEN] (U-12) |
| Open dependencies | U-12 (PDP eligibility rules; exact copy; analytics tracking) |
| Planned FS | FS-21; FS-04 |
| Status | **Proposed** — not approved |

Testing of AC-093.1, AC-093.3, AC-093.4 and AC-093.5 depends on the PDP eligibility rules being resolved under U-12 (owner decision Q-C, §21.3). These criteria refer to eligibility without defining it, and no eligibility rule is set here.

| AC | Parent | Status | Type | Given / When / Then | Verification |
|---|---|---|---|---|---|
| AC-093.1 | FR-093 | Proposed (testing depends on U-12) | Positive | **Given** the flag is enabled and a product that is eligible under the eligibility rules (U-12), **When** its PDP is opened, **Then** a secondary Try-On link is shown. | E2E |
| AC-093.2 | FR-093 | Proposed | Positive | **Given** the PDP Try-On link is shown, **When** the customer activates it, **Then** the `/try-on` page is displayed with the honest unavailable message. *AC basis: PRD proposal, implements R-1 (§21.3).* | E2E |
| AC-093.3 | FR-093 | Proposed (testing depends on U-12) | Negative | **Given** the flag is enabled and a product that is not eligible under the eligibility rules (U-12), **When** its PDP is opened, **Then** no Try-On link is shown. | E2E |
| AC-093.4 | FR-093 | Proposed (testing depends on U-12) | Boundary | **Given** the flag is enabled and an eligible product with no stock in any variant, **When** its PDP is opened, **Then** the Try-On link is shown. *AC basis: PRD proposal, implements OD-G (§21.3).* | E2E |
| AC-093.5 | FR-093 | Proposed (testing depends on U-12) | Positive | **Given** the PDP Try-On link is shown, **When** the PDP is displayed and before the link is activated, **Then** the PDP states that Virtual Try-On is currently unavailable. *AC basis: PRD proposal, implements OD-F (§21.3).* | E2E; Manual |
| *AC pending — U-12* | FR-093 | — | — | PDP eligibility rules: which products count as eligible adult garments. | — |
| *AC pending — U-12* | FR-093 | — | — | Exact wording of the link and its pre-click notice. | — |
| *AC pending — U-12* | FR-093 | — | — | Analytics tracking. | — |

#### 9.4.3 Placement restrictions

##### FR-094 — No entry point on children's products

| Field | Value |
|---|---|
| Statement | The system shall not display a Try-On entry point on the PDP of any children's product. |
| Tier | MVP (DREG §4.2) |
| Priority | Must — owner-approved (2026-12-03, §1.4). This approves the priority only, not the requirement. |
| Basis | DEC-10 ("try-on is unavailable for children's products"); A-5 ("Try-On hidden on Kids products (a v2.x safeguard while Kids is deferred)") |
| Basis status | DEC-10: Approved (Phase 0 decision log); A-5: [DECIDED] (DEC-P1-22a) |
| Open dependencies | — (Kids moves to v2.x under DEC-P1-19; this requirement is a safeguard verified with test data) |
| Planned FS | FS-21; FS-04 |
| Status | **Proposed** — not approved |

| AC | Parent | Status | Type | Given / When / Then | Verification |
|---|---|---|---|---|---|
| AC-094.1 | FR-094 | Proposed | Negative | **Given** the flag is enabled and a product whose audience is children (test data), **When** its PDP is displayed, **Then** no Try-On link is shown, whatever its stock. | Integration |

##### FR-095 — No other placements

| Field | Value |
|---|---|
| Statement | The system shall not display a Try-On entry point anywhere other than the placements in FR-091, FR-092 and FR-093. |
| Tier | MVP (DREG §4.2) |
| Priority | Must — owner-approved (2026-12-03, §1.4). This approves the priority only, not the requirement. |
| Basis | DEC-P1-21 ("No other placement is approved"). Applies OD-H (§21.3). |
| Basis status | [DECIDED] |
| Open dependencies | — |
| Planned FS | FS-21 |
| Status | **Proposed** — not approved |

| AC | Parent | Status | Type | Given / When / Then | Verification |
|---|---|---|---|---|---|
| AC-095.1 | FR-095 | Proposed | Negative | **Given** the flag is enabled, **When** the header, navigation and footer are displayed on any page, **Then** none of them contains a Try-On link or entry point. *AC basis: PRD proposal, implements OD-H (§21.3).* | E2E; Inspection |
| AC-095.2 | FR-095 | Proposed | Negative | **Given** the flag is enabled, **When** product listings, look pages, the cart and checkout are displayed, **Then** none of them contains a Try-On entry point. | E2E; Inspection |

#### 9.4.4 Honest status and no image capture

##### FR-096 — Honest unavailable status

| Field | Value |
|---|---|
| Statement | The system shall describe Virtual Try-On only as currently unavailable, on `/try-on` and in every pre-click notice, without promising or suggesting future availability. |
| Tier | MVP (DREG §4.2) |
| Priority | Must — owner-approved (2026-12-03, §1.4). This approves the priority only, not the requirement. |
| Basis | DEC-P1-01 ("an honest unavailable state only"); DREG §4.2 ("all leading to the honest unavailable state"); ADR-0005 no-fake rule. Applies OD-D and OD-E (§21.3). |
| Basis status | DEC-P1-01: in force (DREG §1); DREG §4.2: [DECIDED]; no-fake rule: Phase 0 decision (DREG §2.3) |
| Open dependencies | U-12 (exact copy) |
| Planned FS | FS-21 |
| Status | **Proposed** — not approved |

| AC | Parent | Status | Type | Given / When / Then | Verification |
|---|---|---|---|---|---|
| AC-096.1 | FR-096 | Proposed | Positive | **Given** the flag is enabled, **When** `/try-on` is displayed, **Then** the page states that Virtual Try-On is currently unavailable. *AC basis: PRD proposal, implements OD-D (§21.3).* | E2E |
| AC-096.2 | FR-096 | Proposed | Negative | **Given** the flag is enabled, **When** `/try-on` is displayed, **Then** no image on it is presented as a Try-On result. *AC basis: ADR-0005 no-fake rule.* | E2E; Manual |
| AC-096.3 | FR-096 | **Approved** — owner, 2026-12-03 | Permission | **Given** a visitor who is not signed in, **When** they activate an entry point, **Then** the unavailable state is displayed without a sign-in prompt. *AC basis: PRD proposal, approved by the owner (2026-12-03). ADR-0005's "Require sign-in" applies only to full Try-On.* | E2E |
| AC-096.4 | FR-096 | Proposed | Negative | **Given** the `/try-on` unavailable message and each pre-click notice (AC-091.3, AC-093.5), **When** they are displayed, **Then** none contains "Coming Soon", any promise or suggestion of future availability, or an availability date. *AC basis: PRD proposal, implements OD-E (§21.3).* | Manual; Inspection; E2E (text check) |
| *AC pending — U-12* | FR-096 | — | — | Exact wording of the unavailable message. OD-E limits what it may say but does not fix the text. | — |

##### FR-097 — No personal-image capture

| Field | Value |
|---|---|
| Statement | The system shall not provide any means to upload, capture, store or transmit a customer photograph for Try-On. |
| Tier | MVP (DREG §4.2) |
| Priority | Must — owner-approved (2026-12-03, §1.4). This approves the priority only, not the requirement. |
| Basis | DEC-P1-13 ("no provider interface, adapters, tables, private bucket, jobs or personal-image infrastructure"); DEC-P1-01 |
| Basis status | DEC-P1-13: [DECIDED]; DEC-P1-01: in force (DREG §1) |
| Open dependencies | — |
| Planned FS | FS-21 |
| Status | **Proposed** — not approved |

| AC | Parent | Status | Type | Given / When / Then | Verification |
|---|---|---|---|---|---|
| AC-097.1 | FR-097 | Proposed | Negative | **Given** the flag is enabled, **When** a customer goes through every entry point and `/try-on`, **Then** no file-upload or camera-capture control is offered. | E2E |
| AC-097.2 | FR-097 | Proposed | Negative | **Given** the MVP codebase and schema, **When** they are inspected, **Then** no Try-On provider interface, adapter, job or asset table, private bucket or background job exists. | Inspection |

#### 9.4.5 Decided items that are not separate requirements

| Item | Status | Handling |
|---|---|---|
| DREG §4.2 Try-On MVP scope effect | [DECIDED] | Sets the tier of FR-090 to FR-097. No separate FR. |
| Full Try-On: Owner-Gated Feature — Timing TBD (DEC-P1-01, DEC-P1-12, DEC-08, Rev 4 tier ruling) | In force / [DECIDED] / Conditionally approved | Deferred scope (§20). No FR. DEC-P1-12 does not authorise implementation. |
| Spike code stays on a `spike/*` branch (DEC-P1-13) | [DECIDED] | Constraint. No FR. |
| DEC-11 (Try-On image retention) and DEC-10 (photographs of minors) | Approved (Phase 0) | Apply only if full Try-On is later approved. FR-097 means no customer photograph is collected in the MVP. No FR. |
| U-5 (Q-8 release-gate rule) | [OPEN] | Not stated as a requirement. No FR or AC depends on it. |

### 9.5 Identity and accounts

**Batch 3 — approved by the owner on 2026-12-03 (§21.3).** This section holds FR-100 to FR-109 and 24 acceptance criteria, all **Approved**. FR-106 and AC-106.1 were approved under Batch 3 decision D-2 and AC-109.2 under D-5. Everything else was approved in the owner's FR-by-FR review. The 18 pending criteria in this section (P-01 to P-17 and P-22, excluding P-18 to P-21) remain **open** and have no AC ID. The approval does not resolve any pending criterion, provisional value, configuration value or tier.

Sources: ADR-0003 (DEC-02, Accepted); DEC-P1-05, DEC-P1-06, DEC-P1-07 and DEC-P1-08 ([DREG §2.1](decision-register.md#21-identity-and-email)); DEC-P1-20 and DEC-P1-22b ([DREG §2.6](decision-register.md#26-platform-governance-and-privacy)); and ARCH-V2-00 §2.2 and §2.7 (Phase 0 direction). The Batch 3 decisions D-0 to D-9, the two accepted corrections and the FR-by-FR review approvals are PRD-level owner decisions recorded in §21.3. They are not Decision Register entries, and the Decision Register remains at v1.0.

Conventions used in §9.5 and §9.10:
- **Numbering:** Batch 3 uses FR-100 to FR-109 (§9.5) and FR-110 to FR-116 (§9.10) (Batch 3 decision D-0, §21.3). AC-101.3 is not used and will not be reused (D-1). FR-098, FR-099 and FR-117 onward are unassigned and are not reserved.
- **Tier:** every Batch 3 requirement is **Rev 4 pending**. Approving a requirement does not assign a tier (§2.5).
- **Priority:** none is assigned, because MVP membership is Rev 4 pending (§2.5).
- **AC basis:** an acceptance criterion has the same basis as its parent requirement unless its row says otherwise.
- **Configuration parameters:** values in `CAPS` are configuration parameters. No value is chosen in this PRD.
- **△P-xx:** marks a criterion whose testing depends on pending item P-xx. The criterion does not decide that item.
- **Pending references:** Batch 3 pending criteria carry a reference P-01 to P-22 for cross-referencing. A P-reference is not an AC ID, and a pending criterion receives an AC ID only after the owner decides the matter (§2.6).
- **Batch 3 decision labels:** the owner decisions D-0 to D-9 (§21.3) are Batch 3 decision labels. They are distinct from the Appendix D alignment notes, which also use the form D-#.

#### 9.5.1 Registration and verification

##### FR-100 — Email/password registration

| Field | Value |
|---|---|
| Statement | The system shall allow a visitor to register an email/password account. The new account stays unverified until its email address is verified. |
| Tier | Rev 4 pending |
| Priority | Not assigned (MVP membership Rev 4 pending, §2.5) |
| Basis | ADR-0003 (DEC-02); DEC-P1-05 |
| Basis status | ADR-0003: Accepted; DEC-P1-05: [DECIDED] |
| Open dependencies | P-01, P-02 (owner confirmation) |
| Planned FS | FS-09 |
| Status | **Approved** — owner, 2026-12-03 (FR-by-FR review) |

| AC | Parent | Status | Type | Given / When / Then | Verification |
|---|---|---|---|---|---|
| AC-100.1 △P-01 | FR-100 | **Approved** — owner, 2026-12-03 (FR-by-FR review; testing depends on P-01) | Positive | **Given** a visitor who is not signed in, **When** they register with an email address that has no account and a password that satisfies the password policy (P-01), **Then** an email/password account is created in the unverified state. | Integration; E2E |
| *AC pending — Owner confirmation (not proposed U-x)* (P-01) | FR-100 | — | — | Password policy. | — |
| *AC pending — Owner confirmation (not proposed U-x)* (P-02) | FR-100 | — | — | What happens when someone registers with an address that already has an account. | — |

##### FR-101 — Verification before sign-in

| Field | Value |
|---|---|
| Statement | The system shall not let an email/password account sign in until its email address has been verified. |
| Tier | Rev 4 pending |
| Priority | Not assigned (MVP membership Rev 4 pending, §2.5) |
| Basis | DEC-P1-05 |
| Basis status | [DECIDED] |
| Open dependencies | P-04, P-22 (owner confirmation) |
| Planned FS | FS-09 |
| Status | **Approved** — owner, 2026-12-03 (FR-by-FR review) |

AC-101.3 was removed in the Batch 3 proposal and became pending item P-22 (Batch 3 decision D-1). Its ID is not used and will not be reused. P-22 is not attributed to DEC-P1-02.

| AC | Parent | Status | Type | Given / When / Then | Verification |
|---|---|---|---|---|---|
| AC-101.1 | FR-101 | **Approved** — owner, 2026-12-03 (FR-by-FR review) | Security | **Given** an unverified email/password account, **When** its correct email and password are submitted to sign in, **Then** no session is created. | Integration; E2E |
| AC-101.2 | FR-101 | **Approved** — owner, 2026-12-03 (FR-by-FR review) | Positive | **Given** an account whose holder has successfully completed verification using a valid verification link, **When** they sign in with the correct credentials, **Then** a session is created. | E2E |
| *AC pending — Owner confirmation (not proposed U-x)* (P-04) | FR-101 | — | — | How long a verification link is valid, whether it is single-use, and whether a resend invalidates earlier links. | — |
| *AC pending — Owner confirmation (not proposed U-x)* (P-22) | FR-101 | — | — | Whether admin functions or application configuration may mark an email/password account as verified. DEC-P1-02 is not cited. | — |

##### FR-102 — Unverified accounts

| Field | Value |
|---|---|
| Statement | The system shall give an unverified account no session, and allow it only to request a new verification email, which is rate-limited. |
| Tier | Rev 4 pending |
| Priority | Not assigned (MVP membership Rev 4 pending, §2.5) |
| Basis | DEC-P1-06 (unverified account permissions) |
| Basis status | [DECIDED] |
| Open dependencies | P-05, P-06 (owner confirmation) |
| Planned FS | FS-09 |
| Status | **Approved** — owner, 2026-12-03 (FR-by-FR review) |

| AC | Parent | Status | Type | Given / When / Then | Verification |
|---|---|---|---|---|---|
| AC-102.1 | FR-102 | **Approved** — owner, 2026-12-03 (FR-by-FR review) | Permission | **Given** an unverified account, **When** a new verification email is requested for it, **Then** a new verification email for that account is written to the outbox. | Integration |
| AC-102.2 | FR-102 | **Approved** — owner, 2026-12-03 (FR-by-FR review) | Boundary | **Given** `VERIFICATION_RESEND_LIMIT` requests have been made for the same unverified account within `VERIFICATION_RESEND_WINDOW`, **When** one more request is made for that account in the window, **Then** it is refused and no new verification email is written to the outbox. *This tests the per-account case only; other rate-limit keys are P-06.* | Integration |
| *AC pending — Owner confirmation (not proposed U-x)* (P-05) | FR-102 | — | — | What happens when a resend is requested for an address that has no account. | — |
| *AC pending — Owner confirmation (not proposed U-x)* (P-06) | FR-102 | — | — | What the resend rate limit counts against. | — |

##### FR-103 — Unverified account clean-up

| Field | Value |
|---|---|
| Statement | The system shall delete an unverified email/password account once the unverified-account retention period has passed. That period is 7 days, provisionally. |
| Tier | Rev 4 pending |
| Priority | Not assigned (MVP membership Rev 4 pending, §2.5) |
| Basis | DEC-P1-06 (unverified account clean-up) |
| Basis status | **[PROVISIONAL]** |
| Open dependencies | U-14; P-08 and P-09 (owner confirmation, tracked under U-14 with owner approval, Batch 3 decision D-6; not official U-14 items); P-03 (owner confirmation) |
| Planned FS | FS-09 |
| Status | **Approved** — owner, 2026-12-03 (FR-by-FR review). The 7-day period remains **provisional**; P-03, P-08 and P-09 remain open. |

| AC | Parent | Status | Type | Given / When / Then | Verification |
|---|---|---|---|---|---|
| AC-103.1 △P-08 | FR-103 | **Approved** — owner, 2026-12-03 (FR-by-FR review; testing depends on P-08) | Boundary | **Given** an unverified account for which every recorded event, whether started by a person or by the system and including its creation, happened more than 7 days ago (provisional), **When** the clean-up runs, **Then** the account is deleted. *Re-check if P-08 sets the start as a time derived from an event, for example a link's expiry.* | Integration |
| AC-103.2 | FR-103 | **Approved** — owner, 2026-12-03 (FR-by-FR review) | Boundary | **Given** an unverified account created less than 7 days ago (provisional), **When** the clean-up runs, **Then** the account is not deleted. | Integration |
| AC-103.3 | FR-103 | **Approved** — owner, 2026-12-03 (FR-by-FR review) | Negative | **Given** a verified account of any age, **When** the unverified-account clean-up runs, **Then** it does not delete that account. | Integration |
| *AC pending — Owner confirmation (not proposed U-x)* (P-03) | FR-103 | — | — | What happens when someone registers again with the address of an unverified account. | — |
| *AC pending — Owner confirmation (proposed U-14; tracking approved, D-6)* (P-08) | FR-103 | — | — | The event the 7-day period starts from. Not an official U-14 item. | — |
| *AC pending — Owner confirmation (proposed U-14; tracking approved, D-6)* (P-09) | FR-103 | — | — | Whether a verification resend restarts the period. Not an official U-14 item. | — |

#### 9.5.2 Sign-in and sign-out

##### FR-104 — Email/password sign-in

| Field | Value |
|---|---|
| Statement | The system shall let a verified email/password account sign in with its email and password and create a session. Sign-in attempts are rate-limited. |
| Tier | Rev 4 pending |
| Priority | Not assigned (MVP membership Rev 4 pending, §2.5) |
| Basis | ADR-0003 (DEC-02); ARCH-V2-00 §2.7 |
| Basis status | ADR-0003: Accepted; ARCH-V2-00 §2.7: Phase 0 direction (approved in principle) |
| Open dependencies | P-07, P-10 (owner confirmation) |
| Planned FS | FS-09 |
| Status | **Approved** — owner, 2026-12-03 (FR-by-FR review) |

| AC | Parent | Status | Type | Given / When / Then | Verification |
|---|---|---|---|---|---|
| AC-104.1 | FR-104 | **Approved** — owner, 2026-12-03 (FR-by-FR review) | Positive | **Given** a verified email/password account, **When** its correct credentials are submitted, **Then** the user is signed in and a session is created. | E2E; Integration |
| AC-104.2 | FR-104 | **Approved** — owner, 2026-12-03 (FR-by-FR review) | Negative | **Given** a verified account, **When** an incorrect password is submitted, **Then** no session is created. | E2E |
| AC-104.3 △P-07 | FR-104 | **Approved** — owner, 2026-12-03 (FR-by-FR review; testing depends on P-07) | Security | **Given** `SIGN_IN_ATTEMPT_LIMIT` attempts have been made with one rate-limit key within `SIGN_IN_ATTEMPT_WINDOW`, **When** another attempt with that key is made in the window, **Then** it is refused and no session is created. *AC basis: ARCH-V2-00 §2.7 (Phase 0 direction).* | Integration |
| *AC pending — Owner confirmation (not proposed U-x)* (P-07) | FR-104 | — | — | What the sign-in rate limit counts against. | — |
| *AC pending — Owner confirmation (not proposed U-x)* (P-10) | FR-104 | — | — | What sign-in failure messages say. | — |

##### FR-105 — Google sign-in

| Field | Value |
|---|---|
| Statement | The system shall provide sign-in with Google OAuth. |
| Tier | Rev 4 pending |
| Priority | Not assigned (MVP membership Rev 4 pending, §2.5) |
| Basis | ADR-0003 (DEC-02) |
| Basis status | Accepted |
| Open dependencies | U-2 (P-14); P-11, P-12, P-13 (owner confirmation). DEC-P1-08 is a constraint, not a requirement (§9.5.4). |
| Planned FS | FS-09 |
| Status | **Approved** — owner, 2026-12-03 (FR-by-FR review). The approval covers sign-in for a VÉRON account **already linked** to a Google account. It does **not** approve first-time account creation through Google (P-11), the verification treatment of Google-created accounts (P-12) or linking to an existing email/password account (P-13). Production sign-in for people who are not listed test users remains pending under U-2 (P-14). |

| AC | Parent | Status | Type | Given / When / Then | Verification |
|---|---|---|---|---|---|
| AC-105.1 | FR-105 | **Approved** — owner, 2026-12-03 (FR-by-FR review) | Positive | **Given** a VÉRON account already linked to a Google account, and that Google account is permitted by the current consent-screen configuration, **When** the Google account completes sign-in, **Then** the person is signed in to that VÉRON account and a session is created. *The link is test data. How a link is created is still pending (P-11, P-13).* | Integration (fixture). E2E of the full journey only once P-11 allows account creation and P-12 is decided, or P-13 allows linking. Manual on staging. |
| *AC pending — Owner confirmation (not proposed U-x)* (P-11) | FR-105 | — | — | Whether a first Google sign-in creates an account. | — |
| *AC pending — Owner confirmation (not proposed U-x)* (P-12) | FR-105 | — | — | How Google-created accounts are treated for email verification. | — |
| *AC pending — Owner confirmation (not proposed U-x)* (P-13) | FR-105 | — | — | Google sign-in when an email/password account with the same address already exists. | — |
| *AC pending — U-2* (P-14) | FR-105 | — | — | Google sign-in for people who are not listed test users, in production. | — |

##### FR-106 — Sign-out

| Field | Value |
|---|---|
| Statement | The system shall let a signed-in user sign out and revoke that session on the server. |
| Tier | Rev 4 pending |
| Priority | Not assigned (MVP membership Rev 4 pending, §2.5) |
| Basis | PRD proposal |
| Basis status | PRD proposal — owner-approved 2026-12-03 (Batch 3 decision D-2) |
| Open dependencies | — |
| Planned FS | FS-09 |
| Status | **Approved** — owner, 2026-12-03 (D-2) |

| AC | Parent | Status | Type | Given / When / Then | Verification |
|---|---|---|---|---|---|
| AC-106.1 | FR-106 | **Approved** — owner, 2026-12-03 (D-2) | Security | **Given** a signed-in user, **When** they sign out, **Then** any later request presenting that session is treated as not signed in. *AC basis: PRD proposal, approved by the owner (2026-12-03, D-2).* | Integration; E2E |

#### 9.5.3 Password reset, password storage and roles

##### FR-107 — Password reset by email only

| Field | Value |
|---|---|
| Statement | The system shall provide password reset only through an emailed reset link, using single-use, hashed, time-limited tokens, and revoke existing sessions when a reset completes. |
| Tier | Rev 4 pending |
| Priority | Not assigned (MVP membership Rev 4 pending, §2.5) |
| Basis | DEC-P1-07; ADR-0003 (DEC-02); ARCH-V2-00 §2.2 |
| Basis status | DEC-P1-07: [DECIDED]; ADR-0003: Accepted; ARCH-V2-00 §2.2: Phase 0 direction (approved in principle) |
| Open dependencies | P-15, P-16 (owner confirmation); P-17 (policy decided by Batch 3 decision D-7; criterion wording and placement await owner confirmation) |
| Planned FS | FS-09 |
| Status | **Approved** — owner, 2026-12-03 (FR-by-FR review). P-17 remains open; no AC ID is assigned for it. |

| AC | Parent | Status | Type | Given / When / Then | Verification |
|---|---|---|---|---|---|
| AC-107.1 | FR-107 | **Approved** — owner, 2026-12-03 (FR-by-FR review) | Positive | **Given** a verified email/password account, **When** a password reset is requested for its address, **Then** a password-reset email addressed to that address is written to the outbox. | Integration |
| AC-107.2 △P-01 | FR-107 | **Approved** — owner, 2026-12-03 (FR-by-FR review; testing depends on P-01) | Positive | **Given** a reset link issued for an account, **When** a new password that satisfies the password policy is set through it, **Then** sign-in succeeds with the new password and fails with the old one. | E2E |
| AC-107.3 | FR-107 | **Approved** — owner, 2026-12-03 (FR-by-FR review) | Negative | **Given** a reset link that has already been used, **When** it is opened again, **Then** it is refused. *AC basis: ARCH-V2-00 §2.2 (Phase 0 direction).* | Integration |
| AC-107.4 | FR-107 | **Approved** — owner, 2026-12-03 (FR-by-FR review) | Boundary | **Given** a reset link older than `PASSWORD_RESET_TOKEN_TTL`, **When** it is opened, **Then** it is refused. *AC basis: ARCH-V2-00 §2.2 (Phase 0 direction).* | Integration |
| AC-107.5 | FR-107 | **Approved** — owner, 2026-12-03 (FR-by-FR review) | Security | **Given** sessions for the account that existed before the reset, **When** the reset completes, **Then** those sessions are revoked. *This applies to reset only. AC basis: ARCH-V2-00 §2.2 (Phase 0 direction).* | Integration |
| AC-107.6 | FR-107 | **Approved** — owner, 2026-12-03 (FR-by-FR review) | Negative | **Given** the admin area, **When** its functions are inspected, **Then** none issues, displays or sends a password-reset link. | Inspection |
| AC-107.7 | FR-107 | **Approved** — owner, 2026-12-03 (FR-by-FR review) | Security | **Given** a reset token has been issued, **When** stored data is inspected, **Then** only a hash of the token is stored. *AC basis: ARCH-V2-00 §2.2 (Phase 0 direction).* | Inspection; Integration |
| *AC pending — Owner confirmation (not proposed U-x)* (P-15) | FR-107 | — | — | What happens when a reset is requested for an address that has no account. | — |
| *AC pending — Owner confirmation (not proposed U-x)* (P-16) | FR-107 | — | — | Password reset for Google-only accounts. | — |
| *AC pending — Owner confirmation (policy decided, D-7; not proposed U-x)* (P-17) | FR-107 | — | — | No password reset for unverified email/password accounts. The policy is decided (D-7); the criterion's wording and placement (FR-107 or FR-102) await owner confirmation. Traces to DEC-P1-06, which is not amended. | — |

##### FR-108 — Password storage

| Field | Value |
|---|---|
| Statement | The system shall store email/password credentials only as Argon2id hashes. |
| Tier | Rev 4 pending |
| Priority | Not assigned (MVP membership Rev 4 pending, §2.5) |
| Basis | ADR-0003 (DEC-02) |
| Basis status | Accepted |
| Open dependencies | — |
| Planned FS | FS-09 |
| Status | **Approved** — owner, 2026-12-03 (FR-by-FR review; placement in §9.5 confirmed by Batch 3 decision D-8) |

| AC | Parent | Status | Type | Given / When / Then | Verification |
|---|---|---|---|---|---|
| AC-108.1 | FR-108 | **Approved** — owner, 2026-12-03 (FR-by-FR review) | Security | **Given** an email/password account, **When** its stored credential is inspected, **Then** it is an Argon2id hash, and no plaintext or reversibly encrypted password exists. | Inspection; Integration |

##### FR-109 — Account roles

| Field | Value |
|---|---|
| Statement | The system shall support only the customer and admin roles, with no Staff role, no read-only role, and no shared login or temporary access for portfolio reviewers. *How the admin role is assigned is not defined in Batch 3; it is deferred to §9.11.* |
| Tier | Rev 4 pending |
| Priority | Not assigned (MVP membership Rev 4 pending, §2.5) |
| Basis | ARCH-V2-00 §2.2; ADR-0003 (DEC-02); DEC-P1-22b; DEC-P1-20 |
| Basis status | ARCH-V2-00 §2.2: Phase 0 direction (approved in principle); ADR-0003: Accepted; DEC-P1-22b: [DECIDED]; DEC-P1-20: [DECIDED] |
| Open dependencies | — (admin provisioning and RBAC enforcement are deferred to §9.11) |
| Planned FS | FS-16 |
| Status | **Approved** — owner, 2026-12-03 (FR-by-FR review). Admin provisioning and RBAC enforcement remain deferred to §9.11. |

| AC | Parent | Status | Type | Given / When / Then | Verification |
|---|---|---|---|---|---|
| AC-109.1 | FR-109 | **Approved** — owner, 2026-12-03 (FR-by-FR review) | Negative | **Given** the role configuration, **When** the role set is inspected, **Then** the only roles are customer and admin; there is no Staff role and no read-only role. | Inspection |
| AC-109.2 | FR-109 | **Approved** — owner, 2026-12-03 (D-5) | Positive | **Given** a visitor registers an email/password account, **When** the account is created, **Then** its role is customer. *AC basis: PRD proposal, approved by the owner (2026-12-03, D-5).* | Integration |
| AC-109.3 | FR-109 | **Approved** — owner, 2026-12-03 (FR-by-FR review) | Negative | **Given** the access configuration, **When** the means of access are inspected, **Then** there is no shared login and no temporary access credential for portfolio reviewers. *AC basis: DEC-P1-20.* | Inspection |

#### 9.5.4 Decided items that are not separate requirements

| Item | Status | Handling |
|---|---|---|
| DEC-P1-08 (Google OAuth consent screen in Testing mode during development; production publishing at the Phase 8 gate) | [DECIDED] | Constraint on FR-105. No separate FR. The production-publishing remainder is pending under U-2 (P-14). |
| DEC-P1-05 and DEC-P1-07 documented limitations (deployed-demo verification and reset limits) | [DECIDED] | Already recorded in §18.2. No separate FR. |
| DEC-P1-02 (guest checkout independent of email verification and delivery) | In force (DREG §1) | Belongs to §9.7 and §9.8. Not implemented in Batch 3; FR-114 does not cover guest checkout. P-22 is not attributed to it. |
| DEC-P1-09 (guest-order linking, options C and D) | [DECIDED] | Belongs to §9.8. Option D depends on FR-100 to FR-105 and on P-11 to P-13. |
| FS-10 account pages | Rev 4 pending | Not drafted in Batch 3. No FR. |
| Admin account creation and RBAC enforcement | — | Deferred to §9.11 (FR-109). No FR in Batch 3. |

#### 9.5.5 Items awaiting owner confirmation

None of these is an official U-item unless its classification says so, and none has an AC ID.

| Ref | Parent | Subject | Classification | When |
|---|---|---|---|---|
| P-01 | FR-100 | Password policy | Owner confirmation (not proposed U-x) | Phase 4 |
| P-02 | FR-100 | Registration with an address that already has an account | Owner confirmation (not proposed U-x) | Owner's stance before Phase 2 |
| P-03 | FR-103 | Registering again with the address of an unverified account | Owner confirmation (not proposed U-x) | Before Phase 4 |
| P-04 | FR-101 | Verification-link validity, single use, and whether a resend invalidates earlier links | Owner confirmation (not proposed U-x) | Phase 4 |
| P-05 | FR-102 | Resend requested for an address that has no account | Owner confirmation (not proposed U-x) | With P-02 |
| P-06 | FR-102 | What the resend rate limit counts against | Owner confirmation (not proposed U-x) | Phase 4 |
| P-07 | FR-104 | What the sign-in rate limit counts against | Owner confirmation (not proposed U-x) | Phase 4 |
| P-08 | FR-103 | The event the 7-day period starts from | Owner confirmation; tracked under U-14 with owner approval (D-6); not an official U-14 item | Answer in Phase 4 |
| P-09 | FR-103 | Whether a verification resend restarts the period | Owner confirmation; tracked under U-14 with owner approval (D-6); not an official U-14 item | Answer in Phase 4 |
| P-10 | FR-104 | What sign-in failure messages say | Owner confirmation (not proposed U-x) | With P-02 |
| P-11 | FR-105 | Whether a first Google sign-in creates an account | Owner confirmation (not proposed U-x) | Before Batch 4 |
| P-12 | FR-105 | How Google-created accounts are treated for email verification | Owner confirmation (not proposed U-x) | Before Batch 4 |
| P-13 | FR-105 | Google sign-in when an email/password account with the same address exists | Owner confirmation (not proposed U-x) | Before Batch 4 |
| P-14 | FR-105 | Google sign-in in production for people who are not listed test users | **AC pending — U-2** (official) | Phase 4/8 |
| P-15 | FR-107 | Reset requested for an address that has no account | Owner confirmation (not proposed U-x) | With P-02 |
| P-16 | FR-107 | Password reset for Google-only accounts | Owner confirmation (not proposed U-x) | Phase 4 or FS-10 |
| P-17 | FR-107 | No password reset for unverified email/password accounts | Policy decided (D-7); criterion wording and placement await owner confirmation; not proposed for a U-item. Traces to DEC-P1-06, which is not amended | Owner confirmation of the criterion |
| P-22 | FR-101 | Whether admin functions or application configuration may mark an email/password account as verified | Owner confirmation (not proposed U-x). DEC-P1-02 is not cited | Owner decision; not time-critical |

### 9.10 Transactional email and outbox

**Batch 3 — approved by the owner on 2026-12-03 (§21.3).** This section holds FR-110 to FR-116 and 15 acceptance criteria, all **Approved**. FR-114 and AC-114.1 to AC-114.3 were approved under Batch 3 decision D-3. The configured maximum in FR-115 and AC-115.2 were approved under D-4. Everything else was approved in the owner's FR-by-FR review. The 4 pending criteria in this section (P-18 to P-21) remain **open** and have no AC ID. The conventions in §9.5 apply.

Sources: DEC-P1-10 ([DREG §2.1](decision-register.md#21-identity-and-email)); the DEC-04 consequences in [DREG §3.1](decision-register.md#3-dependencies-and-consistency) (§18.2); and ARCH-V2-00 §2.6 (Phase 0 direction).

#### 9.10.1 Outbox and delivery

##### FR-110 — Outbox records every email

| Field | Value |
|---|---|
| Statement | The system shall write every transactional email to the outbox, whether or not delivery to its recipient is permitted. |
| Tier | Rev 4 pending |
| Priority | Not assigned (MVP membership Rev 4 pending, §2.5) |
| Basis | DEC-P1-10 |
| Basis status | [DECIDED] |
| Open dependencies | U-14 (P-18) |
| Planned FS | FS-22 |
| Status | **Approved** — owner, 2026-12-03 (FR-by-FR review). P-18 remains open under official U-14. |

*Owner condition (FR-by-FR review): the overall testing strategy must cover FR-110's "every transactional email" obligation, not only the registration verification email. AC-110.1 stays the representative registration scenario. No further criterion is added unless one is shown to be necessary.*

| AC | Parent | Status | Type | Given / When / Then | Verification |
|---|---|---|---|---|---|
| AC-110.1 | FR-110 | **Approved** — owner, 2026-12-03 (FR-by-FR review) | Boundary | **Given** registration with an address that delivery is not permitted to, **When** registration completes, **Then** a verification-email record for that address exists in the outbox. | Integration |
| *AC pending — U-14* (P-18) | FR-110 | — | — | How long outbox records are kept. | — |

##### FR-111 — Delivery only where permitted

| Field | Value |
|---|---|
| Statement | The system shall attempt delivery only to recipients the provider permits, and mark every other email as not sent with the reason "domain pending". |
| Tier | Rev 4 pending |
| Priority | Not assigned (MVP membership Rev 4 pending, §2.5) |
| Basis | DEC-P1-10; DEC-04 consequence (DREG §3.1) |
| Basis status | DEC-P1-10: [DECIDED]; DEC-04: [DEFERRED] (Phase 0) |
| Open dependencies | U-1 (decides who is permitted) |
| Planned FS | FS-22 |
| Status | **Approved** — owner, 2026-12-03 (FR-by-FR review). "Not sent: domain pending" (AC-111.2) remains distinct from an actual provider delivery failure (AC-113.4, FR-115). U-1 remains open and DEC-04 remains deferred. |

| AC | Parent | Status | Type | Given / When / Then | Verification |
|---|---|---|---|---|---|
| AC-111.1 | FR-111 | **Approved** — owner, 2026-12-03 (FR-by-FR review) | Positive | **Given** an outbox email whose recipient is permitted, and the daily limit (FR-116) has not been reached, **When** it is processed, **Then** a delivery attempt is made. | Integration; Contract |
| AC-111.2 | FR-111 | **Approved** — owner, 2026-12-03 (FR-by-FR review) | Negative | **Given** an outbox email whose recipient is not permitted, **When** it is processed, **Then** no delivery attempt is made, and the record is marked not sent with the reason "domain pending". | Integration |

##### FR-112 — No recipient redirection

| Field | Value |
|---|---|
| Statement | The system shall never send an email to any address other than its intended recipient. |
| Tier | Rev 4 pending |
| Priority | Not assigned (MVP membership Rev 4 pending, §2.5) |
| Basis | DEC-P1-10 |
| Basis status | [DECIDED] |
| Open dependencies | — |
| Planned FS | FS-22 |
| Status | **Approved** — owner, 2026-12-03 (FR-by-FR review) |

| AC | Parent | Status | Type | Given / When / Then | Verification |
|---|---|---|---|---|---|
| AC-112.1 | FR-112 | **Approved** — owner, 2026-12-03 (FR-by-FR review) | Security | **Given** an email to a recipient who is not permitted, **When** it is processed, **Then** no copy is sent to any other address, including a permitted one. | Integration; Contract |

##### FR-113 — No false "sent" claims

| Field | Value |
|---|---|
| Statement | The system shall not state or suggest in the UI that an email was sent unless it was sent. |
| Tier | Rev 4 pending |
| Priority | Not assigned (MVP membership Rev 4 pending, §2.5) |
| Basis | DEC-P1-10 |
| Basis status | [DECIDED] |
| Open dependencies | P-19, P-20 (owner confirmation) |
| Planned FS | FS-22 |
| Status | **Approved** — owner, 2026-12-03 (FR-by-FR review). P-19 and P-20 remain open. |

| AC | Parent | Status | Type | Given / When / Then | Verification |
|---|---|---|---|---|---|
| AC-113.1 | FR-113 | **Approved** — owner, 2026-12-03 (FR-by-FR review) | Negative | **Given** registration with an address that is not permitted, **When** the confirmation is displayed, **Then** it does not state or suggest that a verification email was sent. | E2E; Manual |
| AC-113.2 | FR-113 | **Approved** — owner, 2026-12-03 (FR-by-FR review) | Negative | **Given** an unverified account whose address is not permitted, **When** a new verification email is requested, **Then** the UI does not state or suggest that one was sent. | E2E; Manual |
| AC-113.3 | FR-113 | **Approved** — owner, 2026-12-03 (FR-by-FR review) | Negative | **Given** a verified account whose address is not permitted, **When** a password reset is requested, **Then** the UI does not state or suggest that a reset email was sent. | E2E; Manual |
| AC-113.4 | FR-113 | **Approved** — owner, 2026-12-03 (FR-by-FR review) | Failure | **Given** a permitted recipient whose delivery attempt is rejected by the provider (faked), **When** the user views any response to the action that triggered the email, **Then** the UI does not state or suggest that the email was sent. | E2E; Manual |
| *AC pending — Owner confirmation (not proposed U-x)* (P-19) | FR-113 | — | — | What "sent" means: accepted by the provider, or delivered. | — |
| *AC pending — Owner confirmation (not proposed U-x)* (P-20) | FR-113 | — | — | When the UI may say an email was sent, and what it says otherwise. | — |

#### 9.10.2 Delivery independence, retries and limits

##### FR-114 — Identity actions don't depend on delivery

| Field | Value |
|---|---|
| Statement | The system shall complete email/password registration, a verification-email request and a password-reset request whether or not the resulting email is delivered. |
| Tier | Rev 4 pending |
| Priority | Not assigned (MVP membership Rev 4 pending, §2.5) |
| Basis | PRD proposal derived from ARCH-V2-00 §2.6. **Not** DEC-P1-02, and guest checkout is not covered. |
| Basis status | PRD proposal — owner-approved 2026-12-03 (Batch 3 decision D-3) |
| Open dependencies | — |
| Planned FS | FS-22 |
| Status | **Approved** — owner, 2026-12-03 (D-3). Scope is limited to registration, verification-email requests and password-reset requests. |

Each of these criteria checks only that an outbox record exists and is **not marked sent**. None of them asserts that an email was sent.

| AC | Parent | Status | Type | Given / When / Then | Verification |
|---|---|---|---|---|---|
| AC-114.1 | FR-114 | **Approved** — owner, 2026-12-03 (D-3) | Failure | **Given** the provider fails every delivery attempt (faked), **When** a visitor registers with a permitted address, **Then** the account is created and its verification-email record exists, not marked sent. | Integration |
| AC-114.2 | FR-114 | **Approved** — owner, 2026-12-03 (D-3) | Failure | **Given** the provider fails every delivery attempt (faked) and an unverified account with a permitted address, **When** a new verification email is requested, **Then** a new verification-email record exists for the account, not marked sent. | Integration |
| AC-114.3 | FR-114 | **Approved** — owner, 2026-12-03 (D-3) | Failure | **Given** the provider fails every delivery attempt (faked) and a verified account with a permitted address, **When** a password reset is requested, **Then** a password-reset email record exists for the account, not marked sent. | Integration |

##### FR-115 — Retry of failed deliveries

| Field | Value |
|---|---|
| Statement | The system shall retry a failed delivery to a permitted recipient up to a configured maximum number of attempts, and never attempt delivery of an email marked "domain pending". |
| Tier | Rev 4 pending |
| Priority | Not assigned (MVP membership Rev 4 pending, §2.5) |
| Basis | ARCH-V2-00 §2.6 (retry); PRD proposal (maximum); DEC-P1-10 ("domain pending") |
| Basis status | ARCH-V2-00 §2.6: Phase 0 direction (approved in principle); maximum: PRD proposal — owner-approved 2026-12-03 (Batch 3 decision D-4); DEC-P1-10: [DECIDED] |
| Open dependencies | — |
| Planned FS | FS-22 |
| Status | **Approved** — owner, 2026-12-03 (configured maximum, D-4; the rest, FR-by-FR review). The value of `EMAIL_MAX_DELIVERY_ATTEMPTS` is **not** decided; it stays a configuration decision. |

| AC | Parent | Status | Type | Given / When / Then | Verification |
|---|---|---|---|---|---|
| AC-115.1 | FR-115 | **Approved** — owner, 2026-12-03 (FR-by-FR review) | Failure | **Given** a permitted email whose delivery attempt failed, **When** the retry step runs, **Then** another delivery attempt is made. *AC basis: ARCH-V2-00 §2.6 (Phase 0 direction).* | Integration |
| AC-115.2 | FR-115 | **Approved** — owner, 2026-12-03 (D-4) | Boundary | **Given** a permitted email with `EMAIL_MAX_DELIVERY_ATTEMPTS` failed attempts, **When** the retry step runs, **Then** no further attempt is made, and the record is not marked sent. *AC basis: PRD proposal, approved by the owner (2026-12-03, D-4); the value is configuration.* | Integration |
| AC-115.3 | FR-115 | **Approved** — owner, 2026-12-03 (FR-by-FR review) | Negative | **Given** a record marked not sent with the reason "domain pending", **When** the retry step runs, **Then** no delivery attempt is made for it. *AC basis: DEC-P1-10.* | Integration |

##### FR-116 — Daily delivery limit

| Field | Value |
|---|---|
| Statement | The system shall make no more delivery attempts in a day than a configured daily limit. |
| Tier | Rev 4 pending |
| Priority | Not assigned (MVP membership Rev 4 pending, §2.5) |
| Basis | ARCH-V2-00 §2.6 |
| Basis status | Phase 0 direction (approved in principle) |
| Open dependencies | P-21 (owner confirmation) |
| Planned FS | FS-22 |
| Status | **Approved** — owner, 2026-12-03 (FR-by-FR review). The daily limit counts delivery attempts. P-21 remains open. |

| AC | Parent | Status | Type | Given / When / Then | Verification |
|---|---|---|---|---|---|
| AC-116.1 △P-21 | FR-116 | **Approved** — owner, 2026-12-03 (FR-by-FR review; testing depends on P-21) | Boundary | **Given** `EMAIL_DAILY_SEND_LIMIT` delivery attempts have been made in the current day, **When** another permitted email is processed in that day, **Then** no delivery attempt is made for it in that day. *This criterion does not decide the status, retention or later handling of emails held back by the daily limit (P-21).* | Integration |
| *AC pending — Owner confirmation (not proposed U-x)* (P-21) | FR-116 | — | — | When the day starts, and how held-back emails are handled. | — |

#### 9.10.3 Decided items that are not separate requirements

| Item | Status | Handling |
|---|---|---|
| DEC-04 (custom domain) | [DEFERRED] (Phase 0) | Constraint C-2 (§18.1); its consequences are in §18.2. Who is permitted under FR-111 depends on U-1. No separate FR. |
| DEC-P1-10 documented limitation (customer email recorded but not delivered) | [DECIDED] | Already recorded in §18.2. No separate FR. |
| DEC-P1-02 (guest checkout independent of email delivery) | In force (DREG §1) | Belongs to §9.7 and §9.8. FR-114 is not derived from it and does not cover guest checkout. |

#### 9.10.4 Items awaiting owner confirmation

| Ref | Parent | Subject | Classification | When |
|---|---|---|---|---|
| P-18 | FR-110 | How long outbox records are kept | **AC pending — U-14** (official) | Phase 4 |
| P-19 | FR-113 | What "sent" means: accepted by the provider, or delivered | Owner confirmation (not proposed U-x) | Before Phase 2 |
| P-20 | FR-113 | When the UI may say an email was sent, and what it says otherwise | Owner confirmation (not proposed U-x) | Phase 2 |
| P-21 | FR-116 | When the day starts, and how held-back emails are handled | Owner confirmation (not proposed U-x) | Phase 4 |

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
*Built from the drafted requirements. Current content: §9.3 Shop the Look (Batch 1) and §9.4 Try-On entry points (Batch 2). The 26 active Batch 1 criteria in §17.1 were approved by the owner on 2026-12-03 as part of Batch 1. Of the 25 Batch 2 criteria, AC-092.2 and AC-096.3 are approved and 23 are Proposed. The 39 Batch 3 criteria (§9.5 Identity and accounts, §9.10 Transactional email and outbox) were approved by the owner on 2026-12-03. The pending criteria in §17.2 are not approved and have no AC ID.*

### 17.1 Acceptance criteria with IDs

**Batch 1 (§9.3 Shop the Look).**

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

**Batch 2 (§9.4 Try-On entry points).**

| AC | Parent | Status | Type | Verification | AC basis (if not the parent's) |
|---|---|---|---|---|---|
| AC-090.1 | FR-090 | Proposed | Negative | E2E | PRD proposal, implements OD-C |
| AC-090.2 | FR-090 | Proposed | Negative | E2E | — |
| AC-090.3 | FR-090 | Proposed | Positive | Inspection | — |
| AC-090.4 | FR-090 | Proposed | Negative | E2E | PRD proposal, implements OD-C |
| AC-091.1 | FR-091 | Proposed | Positive | E2E | — |
| AC-091.2 | FR-091 | Proposed | Positive | E2E | PRD proposal, implements R-1 |
| AC-091.3 | FR-091 | Proposed | Positive | E2E; Manual | PRD proposal, implements OD-F |
| AC-091.4 | FR-091 | Proposed | Negative | Manual; Inspection | PRD proposal, implements OD-I (with the ADR-0005 no-fake rule) |
| AC-092.1 | FR-092 | Proposed | Positive | E2E | — |
| AC-092.2 | FR-092 | **Approved** — owner, 2026-12-03 | Permission | E2E | PRD proposal — owner-approved 2026-12-03 |
| AC-092.3 | FR-092 | Proposed | Negative | E2E; Inspection | PRD proposal, implements OD-D |
| AC-093.1 | FR-093 | Proposed (testing depends on U-12) | Positive | E2E | — |
| AC-093.2 | FR-093 | Proposed | Positive | E2E | PRD proposal, implements R-1 |
| AC-093.3 | FR-093 | Proposed (testing depends on U-12) | Negative | E2E | — |
| AC-093.4 | FR-093 | Proposed (testing depends on U-12) | Boundary | E2E | PRD proposal, implements OD-G |
| AC-093.5 | FR-093 | Proposed (testing depends on U-12) | Positive | E2E; Manual | PRD proposal, implements OD-F |
| AC-094.1 | FR-094 | Proposed | Negative | Integration | — |
| AC-095.1 | FR-095 | Proposed | Negative | E2E; Inspection | PRD proposal, implements OD-H |
| AC-095.2 | FR-095 | Proposed | Negative | E2E; Inspection | — |
| AC-096.1 | FR-096 | Proposed | Positive | E2E | PRD proposal, implements OD-D |
| AC-096.2 | FR-096 | Proposed | Negative | E2E; Manual | ADR-0005 no-fake rule |
| AC-096.3 | FR-096 | **Approved** — owner, 2026-12-03 | Permission | E2E | PRD proposal — owner-approved 2026-12-03 |
| AC-096.4 | FR-096 | Proposed | Negative | Manual; Inspection; E2E (text check) | PRD proposal, implements OD-E |
| AC-097.1 | FR-097 | Proposed | Negative | E2E | — |
| AC-097.2 | FR-097 | Proposed | Negative | Inspection | — |

Totals for Batch 2: 25 criteria with IDs; **2 Approved** (AC-092.2, AC-096.3) and **23 Proposed**; no withdrawn ID. Proposed criteria applying an owner decision or clarification (12): OD-C (AC-090.1, AC-090.4); OD-D (AC-092.3, AC-096.1); OD-E (AC-096.4); OD-F (AC-091.3, AC-093.5); OD-G (AC-093.4); OD-H (AC-095.1); OD-I (AC-091.4); R-1 (AC-091.2, AC-093.2). Proposed criteria whose testing depends on the U-12 eligibility rules (4): AC-093.1, AC-093.3, AC-093.4, AC-093.5. Requirements whose basis is a PRD proposal: none.

**Batch 3 (§9.5 Identity and accounts).**

| AC | Parent | Status | Type | Verification | AC basis (if not the parent's) |
|---|---|---|---|---|---|
| AC-100.1 △P-01 | FR-100 | **Approved** — owner, 2026-12-03 (FR-by-FR review; testing depends on P-01) | Positive | Integration; E2E | — |
| AC-101.1 | FR-101 | **Approved** — owner, 2026-12-03 (FR-by-FR review) | Security | Integration; E2E | — |
| AC-101.2 | FR-101 | **Approved** — owner, 2026-12-03 (FR-by-FR review) | Positive | E2E | — |
| AC-102.1 | FR-102 | **Approved** — owner, 2026-12-03 (FR-by-FR review) | Permission | Integration | — |
| AC-102.2 | FR-102 | **Approved** — owner, 2026-12-03 (FR-by-FR review) | Boundary | Integration | — |
| AC-103.1 △P-08 | FR-103 | **Approved** — owner, 2026-12-03 (FR-by-FR review; testing depends on P-08) | Boundary | Integration | — |
| AC-103.2 | FR-103 | **Approved** — owner, 2026-12-03 (FR-by-FR review) | Boundary | Integration | — |
| AC-103.3 | FR-103 | **Approved** — owner, 2026-12-03 (FR-by-FR review) | Negative | Integration | — |
| AC-104.1 | FR-104 | **Approved** — owner, 2026-12-03 (FR-by-FR review) | Positive | E2E; Integration | — |
| AC-104.2 | FR-104 | **Approved** — owner, 2026-12-03 (FR-by-FR review) | Negative | E2E | — |
| AC-104.3 △P-07 | FR-104 | **Approved** — owner, 2026-12-03 (FR-by-FR review; testing depends on P-07) | Security | Integration | ARCH-V2-00 §2.7 (Phase 0 direction) |
| AC-105.1 | FR-105 | **Approved** — owner, 2026-12-03 (FR-by-FR review) | Positive | Integration (fixture). E2E of the full journey only once P-11 allows account creation and P-12 is decided, or P-13 allows linking. Manual on staging. | — |
| AC-106.1 | FR-106 | **Approved** — owner, 2026-12-03 (D-2) | Security | Integration; E2E | PRD proposal — owner-approved 2026-12-03 (D-2) |
| AC-107.1 | FR-107 | **Approved** — owner, 2026-12-03 (FR-by-FR review) | Positive | Integration | — |
| AC-107.2 △P-01 | FR-107 | **Approved** — owner, 2026-12-03 (FR-by-FR review; testing depends on P-01) | Positive | E2E | — |
| AC-107.3 | FR-107 | **Approved** — owner, 2026-12-03 (FR-by-FR review) | Negative | Integration | ARCH-V2-00 §2.2 (Phase 0 direction) |
| AC-107.4 | FR-107 | **Approved** — owner, 2026-12-03 (FR-by-FR review) | Boundary | Integration | ARCH-V2-00 §2.2 (Phase 0 direction) |
| AC-107.5 | FR-107 | **Approved** — owner, 2026-12-03 (FR-by-FR review) | Security | Integration | ARCH-V2-00 §2.2 (Phase 0 direction) |
| AC-107.6 | FR-107 | **Approved** — owner, 2026-12-03 (FR-by-FR review) | Negative | Inspection | — |
| AC-107.7 | FR-107 | **Approved** — owner, 2026-12-03 (FR-by-FR review) | Security | Inspection; Integration | ARCH-V2-00 §2.2 (Phase 0 direction) |
| AC-108.1 | FR-108 | **Approved** — owner, 2026-12-03 (FR-by-FR review) | Security | Inspection; Integration | — |
| AC-109.1 | FR-109 | **Approved** — owner, 2026-12-03 (FR-by-FR review) | Negative | Inspection | — |
| AC-109.2 | FR-109 | **Approved** — owner, 2026-12-03 (D-5) | Positive | Integration | PRD proposal — owner-approved 2026-12-03 (D-5) |
| AC-109.3 | FR-109 | **Approved** — owner, 2026-12-03 (FR-by-FR review) | Negative | Inspection | DEC-P1-20 |

**Batch 3 (§9.10 Transactional email and outbox).**

| AC | Parent | Status | Type | Verification | AC basis (if not the parent's) |
|---|---|---|---|---|---|
| AC-110.1 | FR-110 | **Approved** — owner, 2026-12-03 (FR-by-FR review) | Boundary | Integration | — |
| AC-111.1 | FR-111 | **Approved** — owner, 2026-12-03 (FR-by-FR review) | Positive | Integration; Contract | — |
| AC-111.2 | FR-111 | **Approved** — owner, 2026-12-03 (FR-by-FR review) | Negative | Integration | — |
| AC-112.1 | FR-112 | **Approved** — owner, 2026-12-03 (FR-by-FR review) | Security | Integration; Contract | — |
| AC-113.1 | FR-113 | **Approved** — owner, 2026-12-03 (FR-by-FR review) | Negative | E2E; Manual | — |
| AC-113.2 | FR-113 | **Approved** — owner, 2026-12-03 (FR-by-FR review) | Negative | E2E; Manual | — |
| AC-113.3 | FR-113 | **Approved** — owner, 2026-12-03 (FR-by-FR review) | Negative | E2E; Manual | — |
| AC-113.4 | FR-113 | **Approved** — owner, 2026-12-03 (FR-by-FR review) | Failure | E2E; Manual | — |
| AC-114.1 | FR-114 | **Approved** — owner, 2026-12-03 (D-3) | Failure | Integration | — |
| AC-114.2 | FR-114 | **Approved** — owner, 2026-12-03 (D-3) | Failure | Integration | — |
| AC-114.3 | FR-114 | **Approved** — owner, 2026-12-03 (D-3) | Failure | Integration | — |
| AC-115.1 | FR-115 | **Approved** — owner, 2026-12-03 (FR-by-FR review) | Failure | Integration | ARCH-V2-00 §2.6 (Phase 0 direction) |
| AC-115.2 | FR-115 | **Approved** — owner, 2026-12-03 (D-4) | Boundary | Integration | PRD proposal — owner-approved 2026-12-03 (D-4); the value is configuration |
| AC-115.3 | FR-115 | **Approved** — owner, 2026-12-03 (FR-by-FR review) | Negative | Integration | DEC-P1-10 |
| AC-116.1 △P-21 | FR-116 | **Approved** — owner, 2026-12-03 (FR-by-FR review; testing depends on P-21) | Boundary | Integration | — |

Totals for Batch 3: 39 criteria with IDs (24 in §9.5, 15 in §9.10), all **Approved** (owner, 2026-12-03): 6 under Batch 3 decisions D-2 to D-5 (AC-106.1, AC-109.2, AC-114.1, AC-114.2, AC-114.3, AC-115.2) and 33 in the FR-by-FR review. AC-101.3 is not used (D-1). By basis: 26 owner decisions; 7 Phase 0 direction (AC-104.3, AC-107.3, AC-107.4, AC-107.5, AC-107.7, AC-115.1, AC-116.1); 6 PRD proposals, all owner-approved (AC-106.1, AC-109.2, AC-114.1, AC-114.2, AC-114.3, AC-115.2). Criteria whose testing depends on a pending item (△, 5): AC-100.1 (P-01), AC-103.1 (P-08), AC-104.3 (P-07), AC-107.2 (P-01) and AC-116.1 (P-21). AC-105.1 is counted separately: its fixture-based Integration test does not depend on any pending item, and only its full-journey E2E waits for P-11 (allowing account creation) with P-12, or for P-13 (allowing linking). Requirements whose basis is a PRD proposal: FR-106 and FR-114, both owner-approved (D-2, D-3); FR-115's configured maximum is an owner-approved PRD proposal (D-4).

### 17.2 Pending acceptance criteria (no AC ID)

**Batch 1 (§9.3 Shop the Look).** 16 pending criteria in total: 14 pending on official U-6 items (`AC pending — U-6`); 2 Owner confirmation (proposed U-6) (FR-077, FR-081); 0 Owner confirmation (not proposed U-6). None has an AC ID (§2.6).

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

**Batch 2 (§9.4 Try-On entry points).** 8 pending criteria in total, all pending on official U-12 items (`AC pending — U-12`); 0 Owner confirmation. None has an AC ID (§2.6).

| Parent | Pending on | Subject |
|---|---|---|
| FR-091 | U-12 | Exact wording of the entry point and its pre-click notice |
| FR-091 | U-12 | Analytics tracking |
| FR-092 | U-12 | Exact wording of the information content |
| FR-092 | U-12 | Analytics tracking |
| FR-093 | U-12 | PDP eligibility rules |
| FR-093 | U-12 | Exact wording of the link and its pre-click notice |
| FR-093 | U-12 | Analytics tracking |
| FR-096 | U-12 | Exact wording of the unavailable message |

**Batch 3 (§9.5 Identity and accounts; §9.10 Transactional email and outbox).** 22 pending criteria in total: 2 pending on official U-items (`AC pending — U-2`: P-14; `AC pending — U-14`: P-18); 2 Owner confirmation (proposed U-14; tracking approved, D-6) (P-08, P-09), which are not official U-14 items; 1 Owner confirmation (policy decided, D-7; not proposed U-x) (P-17); and 17 Owner confirmation (not proposed U-x). None has an AC ID (§2.6). The references P-01 to P-22 are cross-references, not AC IDs. Timing is in §9.5.5 and §9.10.4.

| Ref | Parent | Pending on | Subject |
|---|---|---|---|
| P-01 | FR-100 | Owner confirmation (not proposed U-x) | Password policy |
| P-02 | FR-100 | Owner confirmation (not proposed U-x) | Registration with an address that already has an account |
| P-03 | FR-103 | Owner confirmation (not proposed U-x) | Registering again with the address of an unverified account |
| P-04 | FR-101 | Owner confirmation (not proposed U-x) | Verification-link validity, single use, and whether a resend invalidates earlier links |
| P-05 | FR-102 | Owner confirmation (not proposed U-x) | Resend requested for an address that has no account |
| P-06 | FR-102 | Owner confirmation (not proposed U-x) | What the resend rate limit counts against |
| P-07 | FR-104 | Owner confirmation (not proposed U-x) | What the sign-in rate limit counts against |
| P-08 | FR-103 | Owner confirmation (proposed U-14; tracking approved, D-6) | The event the 7-day period starts from. Not an official U-14 item. |
| P-09 | FR-103 | Owner confirmation (proposed U-14; tracking approved, D-6) | Whether a verification resend restarts the period. Not an official U-14 item. |
| P-10 | FR-104 | Owner confirmation (not proposed U-x) | What sign-in failure messages say |
| P-11 | FR-105 | Owner confirmation (not proposed U-x) | Whether a first Google sign-in creates an account |
| P-12 | FR-105 | Owner confirmation (not proposed U-x) | How Google-created accounts are treated for email verification |
| P-13 | FR-105 | Owner confirmation (not proposed U-x) | Google sign-in when an email/password account with the same address exists |
| P-14 | FR-105 | U-2 | Google sign-in in production for people who are not listed test users |
| P-15 | FR-107 | Owner confirmation (not proposed U-x) | Reset requested for an address that has no account |
| P-16 | FR-107 | Owner confirmation (not proposed U-x) | Password reset for Google-only accounts |
| P-17 | FR-107 | Owner confirmation (policy decided, D-7; not proposed U-x) | No password reset for unverified email/password accounts. Policy decided (D-7); criterion wording and placement await owner confirmation. DEC-P1-06 is not amended. |
| P-18 | FR-110 | U-14 | How long outbox records are kept |
| P-19 | FR-113 | Owner confirmation (not proposed U-x) | What "sent" means: accepted by the provider, or delivered |
| P-20 | FR-113 | Owner confirmation (not proposed U-x) | When the UI may say an email was sent, and what it says otherwise |
| P-21 | FR-116 | Owner confirmation (not proposed U-x) | When the day starts, and how held-back emails are handled |
| P-22 | FR-101 | Owner confirmation (not proposed U-x) | Whether admin functions or application configuration may mark an email/password account as verified. DEC-P1-02 is not cited. |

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
- Numbering is not a pending input: the ID scheme and ranges are approved (§2.4). Batch 1 uses FR-070 to FR-083; Batch 2 uses FR-090 to FR-097 (owner decision Q1, below); unused IDs, including FR-084 to FR-089, are not reserved and are not a condition of approving any batch.
- **Owner decisions recorded 2026-12-03 (dependency classification only).** These decisions classify dependencies. They do not approve any requirement, acceptance criterion or PRD proposal, do not resolve any U-6 matter, and do not change the Decision Register.
  - **OD-A:** FR-073 and FR-076 remain associated with U-6, and their pending criteria remain `AC pending — U-6`, on the basis of the [OPEN] remainder of DEC-P1-14.5 ("other detailed behaviour") grouped under U-6 (§2.6).
  - **OD-B:** whether units held by the 30-minute stock reservation (DEC-06) count as available is an owner-confirmation dependency of FR-077, FR-078, FR-082 and FR-083, classified "Owner confirmation (not proposed U-6)" (§9.3.5 item 6). It is not an official U-6 item and has no AC ID.
- Owner confirmation of the undecided Shop the Look details in §9.3.5 that are not recorded in the register: items 1 to 5, proposed for U-6 tracking; items 6 and 7, not proposed for U-6 tracking. None of them is an official U-item.
- **Batch 2 owner review recorded 2026-12-03 (owner).** The owner approved the **Batch 2 proposal Revision 3** and authorised recording it in this PRD as version 0.6. That authorisation records the proposal; it does **not** approve the Batch 2 requirements or its Proposed acceptance criteria.
  - **Q1 — Numbering:** Batch 2 uses FR-090 to FR-097.
  - **Q2 — Approvals:** AC-092.2 and AC-096.3 are **approved** (basis: PRD proposal, approved by the owner). The priority **Must** is owner-approved for FR-090 to FR-097; this approves the priority only, not the requirements.
  - **Not approved (Proposed):** FR-090 to FR-097 and the other 23 Batch 2 acceptance criteria (§17.1). Batch 2 is not approved as a whole.
  - **Retained as open:** U-12 [OPEN] (exact customer-facing copy, analytics tracking, PDP eligibility rules) and its 8 pending criteria (§17.2); U-5 [OPEN]. No pending criterion receives an AC ID.
- **Owner decisions OD-C to OD-I recorded 2026-12-03 (PRD-level owner decisions for §9.4).** These are owner decisions recorded in this PRD. They are **not** Decision Register entries and do not change the Decision Register (decision Q-B, below). They do not resolve U-12 or U-5. Acceptance criteria that apply them have the basis "PRD proposal, implements OD-x" and remain Proposed until the owner approves their wording (§9.4 conventions).
  - **OD-C (T1 — flag disabled):** with the entry-point visibility flag disabled, a request for `/try-on` returns HTTP 404 Not Found, and the entire homepage hero slide 2 is hidden. Applied in FR-090 (AC-090.1, AC-090.4).
  - **OD-D (T2 — `/try-on` page):** when enabled, the `/try-on` page itself contains both the informational content and the honest unavailable message. There is no separate unavailable page and no redirect. Applied in FR-092 (AC-092.3) and FR-096 (AC-096.1).
  - **OD-E (T3 — wording):** "Coming Soon" is not used; no future availability is promised and no availability date is given; only the truthful current unavailable status is communicated. Applied in FR-096 (AC-096.4). The exact copy remains [OPEN] under U-12.
  - **OD-F (T4 — pre-click disclosure):** the homepage hero slide 2 and PDP entry points disclose that Virtual Try-On is currently unavailable before activation. Applied in FR-091 (AC-091.3) and FR-093 (AC-093.5).
  - **OD-G (T5 — out-of-stock products):** eligible adult-garment products display the Try-On link even when out of stock; stock availability does not determine eligibility. Applied in FR-093 (AC-093.4). It does not make any children's product eligible (FR-094).
  - **OD-H (T6 — placement restrictions):** no Try-On links in the header, navigation or footer. Only the three owner-approved placements are allowed: (1) homepage hero slide 2; (2) the `/try-on` information page; (3) eligible adult-garment PDPs. Applied in FR-095 (AC-095.1).
  - **OD-I (T7 — hero visual):** the Plain ↔ Styled visual is permitted only as a conceptual fashion comparison. It must not imply AI-generated Try-On output or a real transformation. The no-fake-result rule (ADR-0005) is preserved. Applied in FR-091 (AC-091.4).
- **Clarification R-1 recorded 2026-12-03 (owner).** Recorded separately from OD-C to OD-I; it is not numbered as an OD. **R-1 — entry-point destinations:** both the homepage hero and the PDP Try-On entry points navigate to `/try-on`, which contains the informational content and the unavailable message (OD-D). Applied in FR-091 (AC-091.2) and FR-093 (AC-093.2). R-1 is not a Decision Register entry.
- **Owner decisions on Batch 2 recording (2026-12-03).**
  - **Q-B — Decision recording:** OD-C to OD-I are recorded in this section. The Decision Register stays at **v1.0, unchanged**; no v1.1 is created.
  - **Q-C — Eligibility-dependent criteria:** AC-093.1, AC-093.3, AC-093.4 and AC-093.5 stay **Proposed**. Their testing depends on the PDP eligibility rules being resolved under U-12. No eligibility rule is invented.
  - **Q-D — Phase 0 alignment issues:** D-16 and D-17 are added to Appendix D as alignment issues. No Phase 0 document is changed.
- **Batch 3 approval recorded 2026-12-03 (owner).** Decision: "Approve Batch 3 insertion", on the basis of the owner-reviewed Batch 3 proposal (Revision 4, corrected and reconciled).
  - **Approved:** §9.5 Identity and accounts (FR-100 to FR-109) and §9.10 Transactional email and outbox (FR-110 to FR-116): all 17 requirements and all 39 identified acceptance criteria (§17.1).
  - **Retained as open (not approved, not resolved):** the 22 pending criteria P-01 to P-22 with their classifications (§17.2); U-1, U-2 and U-14; the provisional 7-day period (DEC-P1-06 [PROVISIONAL]); every configuration parameter value; and the tier of every Batch 3 requirement (Rev 4 pending, no priority). No pending criterion receives an AC ID.
  - **Not affected:** the Decision Register (v1.0, unchanged); Batch 1 and Batch 2; Appendix D (no new entries); §21.1.
- **Batch 3 decisions D-0 to D-9 recorded 2026-12-03 (PRD-level owner decisions for §9.5 and §9.10).** These are owner decisions recorded in this PRD. They are **not** Decision Register entries and do not change the Decision Register. The labels D-0 to D-9 are Batch 3 decision labels, distinct from the Appendix D alignment notes.
  - **D-0 — Numbering:** FR-100 to FR-109 for §9.5 Identity; FR-110 to FR-116 for §9.10 Email outbox.
  - **D-1 — AC-101.3:** removed from the numbered criteria; its ID is not used. It becomes **P-22**, which waits for owner confirmation, is not proposed for any U-item, and does not cite DEC-P1-02.
  - **D-2 — Sign-out:** **FR-106 and AC-106.1 Approved.**
  - **D-3 — Actions don't depend on delivery:** **FR-114 and AC-114.1 to AC-114.3 Approved.** Scope stays limited to registration, verification-email requests and password-reset requests.
  - **D-4 — Retry cap:** **The cap part of FR-115 and AC-115.2 Approved.** The value of `EMAIL_MAX_DELIVERY_ATTEMPTS` stays a configuration decision. The rest of FR-115 stays Proposed.
  - **D-5 — Self-registered role:** **AC-109.2 Approved.**
  - **D-6 — U-14 tracking:** the owner approved tracking P-08 and P-09 under U-14. Their answers stay deferred to Phase 4. They are not official register items.
  - **D-7 — Reset for unverified accounts:** the policy is decided: no password reset for unverified email/password accounts. The criterion's wording and placement wait for owner confirmation (P-17). D-7 is consistent with DEC-P1-06 ("The only available action is requesting a new verification email"); DEC-P1-06 is not amended.
  - **D-8 — Argon2id:** FR-108 stays in §9.5. This confirms placement only, so FR-108 and AC-108.1 stay Proposed.
  - **D-9 — Corrections:** AC-103.1, AC-105.1, FR-109 (with AC-109.1 and AC-109.3) and AC-116.1 revised as approved by the owner.
  - *Note on D-4: 'The rest of FR-115 stays Proposed' describes its status when D-4 was made. FR-115 and AC-115.1 and AC-115.3 were Approved later, in the FR-by-FR review. D-4 itself is unchanged. The value of EMAIL_MAX_DELIVERY_ATTEMPTS remains undecided.*
  - *Note on D-8: "FR-108 and AC-108.1 stay Proposed" describes their status when D-8 was made. Both were Approved later, in the FR-by-FR review. D-8 itself is unchanged.*
- **Batch 3 accepted corrections recorded 2026-12-03 (owner).**
  - **AC-103.1 (Option A):** the Given condition is "an unverified account for which every recorded event, whether started by a person or by the system and including its creation, happened more than 7 days ago (provisional)"; the criterion is marked △P-08, with the note "Re-check if P-08 sets the start as a time derived from an event, for example a link's expiry." No P-09 marker.
  - **AC-105.1:** verification is "Integration (fixture). E2E of the full journey only once P-11 allows account creation and P-12 is decided, or P-13 allows linking. Manual on staging." The fixture-based Integration test does not depend on these pending decisions.
- **Batch 3 FR-by-FR review recorded 2026-12-03 (owner).** All 17 requirements and all 39 identified acceptance criteria are **Approved**. The approvals do not decide any pending criterion, configuration value, provisional value or tier. Conditions recorded with the approvals:
  - **AC-101.2:** wording corrected to require that the holder has successfully completed verification using a valid verification link, not merely opened one.
  - **FR-103:** the 7-day period remains **provisional** and its basis remains [PROVISIONAL] under U-14. P-03, P-08 and P-09 remain open. AC-103.1 keeps the accepted Option A wording, △P-08 and its note.
  - **FR-105:** the approval covers sign-in for an account already linked to a Google account. It does **not** approve first-time account creation through Google (P-11), the verification treatment of Google-created accounts (P-12) or linking to an existing email/password account (P-13). P-14 remains pending under U-2.
  - **FR-107:** the statement is unchanged. P-17 remains open for criterion wording and placement, and no AC ID is assigned for it.
  - **FR-109:** admin provisioning (admin-role assignment) and RBAC enforcement are deferred to §9.11.
  - **FR-110:** the overall testing strategy must cover every transactional email, not only the registration verification email tested by AC-110.1, which remains the representative registration scenario. No further criterion is added unless one is shown to be necessary. P-18 remains open under official U-14.
  - **FR-111:** "not sent: domain pending" (AC-111.2) remains distinct from an actual provider delivery failure (AC-113.4, FR-115). U-1 remains open and DEC-04 remains deferred.
  - **FR-113:** P-19 and P-20 remain open.
  - **FR-115:** the requirement and all three of its criteria are approved. The value of `EMAIL_MAX_DELIVERY_ATTEMPTS` is **not** decided; it remains a configuration decision (D-4).
  - **FR-116:** the daily limit counts delivery attempts. P-21 remains open.
  - **Configuration parameters:** `VERIFICATION_RESEND_LIMIT`, `VERIFICATION_RESEND_WINDOW`, `SIGN_IN_ATTEMPT_LIMIT`, `SIGN_IN_ATTEMPT_WINDOW`, `PASSWORD_RESET_TOKEN_TTL`, `EMAIL_MAX_DELIVERY_ATTEMPTS` and `EMAIL_DAILY_SEND_LIMIT` have no values in this PRD.
- Owner confirmation of the Batch 3 items that the register does not record (§9.5.5, §9.10.4): the 17 items classified "Owner confirmation (not proposed U-x)" (P-01 to P-07, P-10 to P-13, P-15, P-16, P-19 to P-22) and the criterion for P-17. P-11, P-12 and P-13 are needed before Batch 4 (§9.8). None of them is an official U-item.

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
*Rows are added with each requirement batch. Current rows: Batch 1 (§9.3 Shop the Look), approved by the owner on 2026-12-03, Batch 2 (§9.4 Try-On entry points), Proposed and not approved, and Batch 3 (§9.5 Identity and accounts; §9.10 Transactional email and outbox), approved by the owner on 2026-12-03 (§21.3). No approval resolves any pending criterion or open dependency recorded here. This appendix is the authoritative Phase 1 traceability matrix; `specs/traceability.md` is not modified.*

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
| FR-090 | Entry-point visibility flag | MVP | DEC-P1-13 | [DECIDED] | — | AC-090.1–.4 (proposed) | FS-21 | | | Proposed |
| FR-091 | Homepage hero slide 2 | MVP | DEC-P1-21 | [DECIDED] | U-12 | AC-091.1–.4 (proposed); 2 pending | FS-21; FS-02 | | | Proposed |
| FR-092 | `/try-on` page | MVP | DEC-P1-21 | [DECIDED] | U-12 | AC-092.1, AC-092.3 (proposed); AC-092.2 (approved); 2 pending | FS-21 | | | Proposed |
| FR-093 | PDP secondary link | MVP | DEC-P1-21 | [DECIDED]; eligibility rules [OPEN] | U-12 | AC-093.1–.5 (proposed; testing of .1, .3, .4, .5 depends on U-12); 3 pending | FS-21; FS-04 | | | Proposed |
| FR-094 | No entry point on children's products | MVP | DEC-10; A-5 | Approved (Phase 0); [DECIDED] | — | AC-094.1 (proposed) | FS-21; FS-04 | | | Proposed |
| FR-095 | No other placements | MVP | DEC-P1-21 | [DECIDED] | — | AC-095.1–.2 (proposed) | FS-21 | | | Proposed |
| FR-096 | Honest unavailable status | MVP | DEC-P1-01; DREG §4.2; ADR-0005 no-fake rule | In force; [DECIDED]; Phase 0 decision | U-12 | AC-096.1, .2, .4 (proposed); AC-096.3 (approved); 1 pending | FS-21 | | | Proposed |
| FR-097 | No personal-image capture | MVP | DEC-P1-13; DEC-P1-01 | [DECIDED]; in force | — | AC-097.1–.2 (proposed) | FS-21 | | | Proposed |
| FR-100 | Email/password registration | Rev 4 pending | ADR-0003; DEC-P1-05 | Accepted; [DECIDED] | P-01, P-02 | AC-100.1 (△P-01); 2 pending | FS-09 | | | Approved (owner, 2026-12-03) |
| FR-101 | Verification before sign-in | Rev 4 pending | DEC-P1-05 | [DECIDED] | P-04, P-22 | AC-101.1–.2; AC-101.3 not used; 2 pending | FS-09 | | | Approved (owner, 2026-12-03) |
| FR-102 | Unverified accounts | Rev 4 pending | DEC-P1-06 | [DECIDED] | P-05, P-06 | AC-102.1–.2; 2 pending | FS-09 | | | Approved (owner, 2026-12-03) |
| FR-103 | Unverified account clean-up | Rev 4 pending | DEC-P1-06 (clean-up) | [PROVISIONAL] | U-14; P-08, P-09 (tracked under U-14, D-6; not official); P-03 | AC-103.1 (△P-08), AC-103.2–.3; 3 pending | FS-09 | | | Approved (owner, 2026-12-03); 7-day period provisional |
| FR-104 | Email/password sign-in | Rev 4 pending | ADR-0003; ARCH-V2-00 §2.7 | Accepted; Phase 0 direction | P-07, P-10 | AC-104.1–.2, AC-104.3 (△P-07); 2 pending | FS-09 | | | Approved (owner, 2026-12-03) |
| FR-105 | Google sign-in | Rev 4 pending | ADR-0003 | Accepted | U-2 (P-14); P-11, P-12, P-13 | AC-105.1; 4 pending | FS-09 | | | Approved (owner, 2026-12-03); already-linked accounts only |
| FR-106 | Sign-out | Rev 4 pending | PRD proposal | PRD proposal (owner-approved 2026-12-03, D-2) | — | AC-106.1 (approved proposal) | FS-09 | | | Approved (owner, 2026-12-03, D-2) |
| FR-107 | Password reset by email only | Rev 4 pending | DEC-P1-07; ADR-0003; ARCH-V2-00 §2.2 | [DECIDED]; Accepted; Phase 0 direction | P-15, P-16, P-17 | AC-107.1, AC-107.2 (△P-01), AC-107.3–.7; 3 pending | FS-09 | | | Approved (owner, 2026-12-03) |
| FR-108 | Password storage | Rev 4 pending | ADR-0003 | Accepted | — | AC-108.1 | FS-09 | | | Approved (owner, 2026-12-03) |
| FR-109 | Account roles | Rev 4 pending | ARCH-V2-00 §2.2; ADR-0003; DEC-P1-22b; DEC-P1-20 | Phase 0 direction; Accepted; [DECIDED]; [DECIDED] | — (admin provisioning and RBAC deferred to §9.11) | AC-109.1, AC-109.3; AC-109.2 (approved proposal) | FS-16 | | | Approved (owner, 2026-12-03) |
| FR-110 | Outbox records every email | Rev 4 pending | DEC-P1-10 | [DECIDED] | U-14 (P-18) | AC-110.1; 1 pending | FS-22 | | | Approved (owner, 2026-12-03) |
| FR-111 | Delivery only where permitted | Rev 4 pending | DEC-P1-10; DEC-04 consequence | [DECIDED]; [DEFERRED] | U-1 | AC-111.1–.2 | FS-22 | | | Approved (owner, 2026-12-03) |
| FR-112 | No recipient redirection | Rev 4 pending | DEC-P1-10 | [DECIDED] | — | AC-112.1 | FS-22 | | | Approved (owner, 2026-12-03) |
| FR-113 | No false "sent" claims | Rev 4 pending | DEC-P1-10 | [DECIDED] | P-19, P-20 | AC-113.1–.4; 2 pending | FS-22 | | | Approved (owner, 2026-12-03) |
| FR-114 | Identity actions don't depend on delivery | Rev 4 pending | PRD proposal (derived from ARCH-V2-00 §2.6) | PRD proposal (owner-approved 2026-12-03, D-3) | — | AC-114.1–.3 (approved proposal) | FS-22 | | | Approved (owner, 2026-12-03, D-3) |
| FR-115 | Retry of failed deliveries | Rev 4 pending | ARCH-V2-00 §2.6; PRD proposal (maximum); DEC-P1-10 | Phase 0 direction; PRD proposal (owner-approved, D-4); [DECIDED] | — | AC-115.1, AC-115.3; AC-115.2 (approved proposal) | FS-22 | | | Approved (owner, 2026-12-03); `EMAIL_MAX_DELIVERY_ATTEMPTS` value is configuration, not decided |
| FR-116 | Daily delivery limit | Rev 4 pending | ARCH-V2-00 §2.6 | Phase 0 direction | P-21 | AC-116.1 (△P-21); 1 pending | FS-22 | | | Approved (owner, 2026-12-03) |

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
| DEC-P1-01 | In force (DREG §1) | FR-096, FR-097 (Proposed) | Promotional entry points and an honest unavailable state only. Full Try-On is Owner-Gated (§9.4.5, §20). |
| DEC-P1-13 | [DECIDED] | FR-090, FR-097 (Proposed) | Visibility flag only; no provider abstraction or personal-image infrastructure. Spike code on `spike/*` is a constraint, no FR. |
| DEC-P1-21 | [DECIDED]; remainder [OPEN] | FR-091, FR-092, FR-093, FR-095 (Proposed) | Remainder (copy wording, analytics details, PDP eligibility rules) is pending under U-12. OD-F, OD-G, OD-H, OD-I and R-1 (§21.3) are PRD-level owner decisions applied to these requirements, not register decisions. |
| DEC-10 | Approved (Phase 0) | FR-094 (Proposed) | The photographs-of-minors part applies only if full Try-On is approved (§9.4.5). |
| A-5 | [DECIDED] (DEC-P1-22a) | FR-094 (Proposed) | v2.x safeguard while Kids is deferred (DEC-P1-19) |
| ADR-0005 no-fake rule | Phase 0 decision (DREG §2.3) | FR-096 (AC-096.2); AC-091.4 (with OD-I) | — |
| DREG §4.2 (Try-On scope effect) | [DECIDED] | Tier of FR-090 to FR-097 | Constraint, no FR |
| ADR-0003 / DEC-02 | Accepted (Phase 0) | FR-100, FR-104, FR-105, FR-107, FR-108, FR-109 | Better Auth with Drizzle; Argon2id; Google OAuth; database sessions. FR-105 covers already-linked accounts only; P-11 to P-13 remain open. |
| DEC-P1-05 | [DECIDED] | FR-100, FR-101 | Deployed-demo verification limitation recorded in §18.2 (no separate FR). |
| DEC-P1-06 (unverified account permissions) | [DECIDED] | FR-102 | Batch 3 decision D-7 (no password reset for unverified accounts; P-17) is an owner decision consistent with DEC-P1-06, not an amendment. |
| DEC-P1-06 (unverified account clean-up) | [PROVISIONAL] | FR-103 | 7-day period provisional. Start event (P-08) and resend effect (P-09) tracked under U-14 with owner approval (D-6); not official U-14 items. |
| DEC-P1-07 | [DECIDED] | FR-107 | Reset limitation recorded in §18.2 (no separate FR). |
| DEC-P1-08 | [DECIDED] | Constraint, no FR | Constraint on FR-105. The production-publishing remainder is pending under U-2 (P-14). |
| DEC-P1-10 | [DECIDED] | FR-110, FR-111, FR-112, FR-113, FR-115 (AC-115.3) | Outbox, delivery only where permitted, "domain pending", no false "sent" claims, no redirection. |
| DEC-P1-20 | [DECIDED] | FR-109 (AC-109.3) | No shared login, temporary access or read-only role for portfolio reviewers. |
| DEC-P1-22b | [DECIDED] | FR-109 | Staff role moved to v2.x; only customer and admin roles. |
| DEC-04 | [DEFERRED] (Phase 0) | FR-111 (who is permitted) | Constraint C-2; consequences in §18.2; U-1 remains open. |
| ARCH-V2-00 §2.2 | Phase 0 direction (approved in principle) | FR-107, FR-109 | Token hashing, single use and expiry (AC-107.3, .4, .5, .7); role direction. |
| ARCH-V2-00 §2.6 | Phase 0 direction (approved in principle) | FR-115 (retry), FR-116; FR-114 (owner-approved PRD proposal derived from it, D-3) | The configured retry maximum is an owner-approved PRD proposal (D-4); its value is not decided. |
| ARCH-V2-00 §2.7 | Phase 0 direction (approved in principle) | FR-104 (AC-104.3) | Sign-in rate limiting; the rate-limit key is P-07. |

**A.3 Open-item impact matrix.**

| Item | Status (as recorded) | Affected FR/NFR | Pending ACs | Blocks FS / phase |
|---|---|---|---|---|
| U-6 | [OPEN] | FR-073, FR-074, FR-075, FR-076, FR-077, FR-079, FR-080, FR-081, FR-082, FR-083 | 14 (see §17.2) | FS-20 detailed specification; expected resolution "Step 6 / owner ruling" |
| U-12 | [OPEN] | FR-091, FR-092, FR-093, FR-096 | 8 (see §17.2). Testing of AC-093.1, AC-093.3, AC-093.4 and AC-093.5 also depends on the PDP eligibility rules. | FS-21 detailed specification; expected resolution "Later specification" |
| U-2 | [OPEN] | FR-105 | 1 (P-14; see §17.2) | FS-09; expected resolution "Phase 4/8 verification" |
| U-14 | [PROVISIONAL] | FR-103 (provisional obligation), FR-110 | 1 official (P-18; see §17.2). Tracked separately with owner approval (D-6), **not counted as official**: P-08 and P-09 (FR-103). | FS-09, FS-22; expected resolution "Phase 4" |
| U-1 | [DEFERRED] (Phase 0) | FR-111 (who is permitted) | 0 | FS-22; expected resolution "Before production email or public R2 media" |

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
| D-16 | [Feature catalogue](../../docs/plans/v2-feature-catalogue.md) FS-02 | "3-slide hero carousel" | OD-C (§21.3): the entire hero slide 2 is hidden when the Try-On flag is disabled. The 3-slide carousel must be reconciled with this decision. | CR-002 (candidate), proposed association |
| D-17 | [Asset requirements](../../docs/plans/v2-asset-requirements.md) AST-HERO-02 | Visual narrative "Upload → Try → Shop"; left third kept clean for "3-step copy" | DEC-P1-13 (no upload); ADR-0005 no-fake rule and OD-I (no fake result); OD-E (no promise of future availability). The story must be reconciled with these decisions. | — (noted for the Phase 2 asset catalogue) |
