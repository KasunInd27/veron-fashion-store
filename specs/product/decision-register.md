# VÉRON 2.0 — Phase 1 Decision Register

| | |
|---|---|
| **Document ID** | DREG-V2-01 |
| **Version** | 1.0 |
| **Status** | Approved by owner 2026-12-02, with the owner's clarifications applied |
| **Phase** | Phase 1 — Product Requirements, Step 2 |
| **Related** | Phase 1 Step 1 proposal Rev 4 (approved 2026-12-02) · [Phase 0 decision log](../../docs/decisions/README.md) · [SDD process](../README.md) |

## Status labels

| Label | Meaning |
|---|---|
| **[DECIDED]** | Explicitly approved by the owner. |
| **[PROVISIONAL]** | Approved by the owner as provisional only; may change without a change request until finalised. |
| **[DEFERRED]** | Explicitly postponed by the owner to a later phase or gate. |
| **[OPEN]** | Still requires a future owner decision, detailed specification or verification. |

Where an owner ruling covered only part of a recommendation, only that part is [DECIDED]. The remainder is recorded as [OPEN]. Recommendations, assumptions and technical suggestions are not decisions unless a ruling below covers them.

Terminology: a **look** is a Shop the Look editorial composition. It is distinct from the catalogue **Collection** entity.

---

## 1. Decisions already in force (not reopened)

| ID | Decision | Source |
|---|---|---|
| DEC-01 | Production (`main`) unchanged until the v2.0 release; one `staging → main` promotion | Phase 0 |
| DEC-02 / ADR-0003 | Better Auth 1.7.x with Drizzle | Phase 0 |
| DEC-03 | Guest checkout, optional account creation after checkout | Phase 0 |
| DEC-04 | Custom domain **deferred** | Phase 0 |
| DEC-05 | LKR only | Phase 0 |
| DEC-06 | 30-minute stock reservation | Phase 0 |
| DEC-08 / ADR-0005 | Try-On provider: Phase 5 feasibility spike only; provider decision pending | Phase 0 (conditional) |
| DEC-09 | English only | Phase 0 |
| DEC-10 | No Try-On for children's products or photographs of minors | Phase 0 |
| DEC-11 | Try-On images deleted within 24 h, plus immediate user deletion | Phase 0 |
| DEC-14 | Vercel Hobby for the non-commercial, labelled demo store | Phase 0 |
| DEC-P1-01 | MVP includes the Try-On promotional entry point and an honest unavailable state only; full feature needs the Phase 5 evaluation and explicit owner approval | Phase 1 Step 1 |
| DEC-P1-02 | Guest checkout independent of email verification and delivery; verification limits documented; no workaround; Better Auth unchanged | Phase 1 Step 1 |
| DEC-P1-03 | "Display the listed product price in LKR. Do not calculate or display a separate VAT/tax amount. Tax treatment must be reviewed before real commercial trading." | Phase 1 Step 1 |
| DEC-P1-04 | Cash on Delivery excluded from the MVP; PayHere Sandbox is the MVP payment method; COD only via an approved change request | Phase 1 Step 1 |
| Rev 4 tiers | Full Try-On is an **Owner-Gated Feature — Timing TBD**; Phase 12 stays in the roadmap but does not authorise implementation | Phase 1 Step 1 |

Phase 0 still-open items: DEC-13 (fonts and icons, Phase 2) [OPEN]; DEC-15 (PayHere notify reachability on staging, Phase 4/5) [OPEN].

---

## 2. Step 2 decision register (owner rulings of 2026-12-02)

### 2.1 Identity and email

| ID | Question | Ruling | Status | Recorded scope |
|---|---|---|---|---|
| DEC-P1-05 | Q-1 Email/password verification | A | [DECIDED] | Email verification required before an email/password account can sign in (Better Auth `requireEmailVerification`). The deployed-demo limitation is documented. |
| DEC-P1-06 | Q-2 Unverified account permissions | A | [DECIDED] | Unverified accounts receive **no session**. The only available action is requesting a new verification email (rate-limited). |
| DEC-P1-06 | Q-2 Unverified account clean-up | — | [PROVISIONAL] | Deletion of unverified accounts after **7 days** is provisional, because the overall retention schedule (DEC-P1-23) is provisional. |
| DEC-P1-07 | Q-3 Password reset for non-owner accounts | A | [DECIDED] | Email-only reset (standard Better Auth). Limitation documented. No admin-issued reset links. |
| DEC-P1-08 | Q-4 Google OAuth consent screen | B | [DECIDED] | Testing mode during development; production publishing decided at the Phase 8 gate. |
| | | | [OPEN] | Verify whether a `*.vercel.app` homepage and privacy-policy URL is acceptable for production publishing (may depend on DEC-04). |
| DEC-P1-10 | Q-6 Transactional email in the demo | A | [DECIDED] | All emails written to the outbox. Delivery attempted only where the provider permits (the owner's verified address); others marked not-sent with reason "domain pending". The UI never claims an email was sent unless it was. No recipient redirection. |

### 2.2 Guest orders

| ID | Question | Ruling | Status | Recorded scope |
|---|---|---|---|---|
| DEC-P1-11 | Q-7 Guest order access mechanism | G-a + G-c | [DECIDED] | **G-a** unguessable secret link (random token; only its hash stored) as the primary mechanism. **G-c** signed device cookie as a same-device convenience. **Not approved:** G-b (access code), G-d as an access mechanism, G-e (SMS OTP). |
| DEC-P1-11a | Q-7 Credential expiry | Fixed 180 days from order creation | [DECIDED] | Expiry is **not** extended by order status updates. |
| | | | [OPEN] | G-c cookie lifetime and its relationship to the 180-day credential. |
| DEC-P1-09 | Q-5 Guest-order linking | C + D | [DECIDED] | **C:** a signed-in user claims a guest order by opening its secret link (G-a) and confirming. **D:** a guest signs in or registers on the confirmation page and that order is linked. Automatic linking by email match (option B) is **not approved**. |

### 2.3 AI Virtual Try-On

| ID | Question | Ruling | Status | Recorded scope |
|---|---|---|---|---|
| DEC-P1-12 | Q-8 Full Try-On timing | C | [DECIDED] | Implementation is decided at the Phase 5 evaluation. If approved then, Phase 12 may implement it; otherwise Phase 12 covers Shop the Look only. This does **not** authorise implementation (see §3.5). |
| | Q-8 Release-gate rule | — | [OPEN] | Proposed rule "Try-On never blocks the v2.0 release" is **not approved**. |
| DEC-P1-13 | Q-9 Provider abstraction in the MVP | A | [DECIDED] | None in the MVP: no provider interface, adapters, tables, private bucket, jobs or personal-image infrastructure. Only a configuration flag controlling entry-point visibility. Spike code stays on a `spike/*` branch. |
| DEC-P1-21 | Q-17 Entry-point placements | A | [DECIDED] | Approved placements: (1) homepage hero slide 2; (2) `/try-on` information page; (3) secondary link on eligible adult-garment PDPs. No other placement is approved. |
| | Q-17 Details | — | [OPEN] | Exact copy wording; analytics tracking details; exact PDP eligibility rules. |

ADR-0005's no-fake rule (no fabricated or composited result imagery) continues to apply as a Phase 0 decision.

### 2.4 Catalogue and merchandising

| ID | Question | Ruling | Status | Recorded scope |
|---|---|---|---|---|
| DEC-P1-19 | Q-15 Category set | B | [DECIDED] | VÉRON-specific structure (Women, Men, Leather Goods & Accessories; New In as a collection; Edits). **Kids moves to v2.x.** |
| | Q-15 Labels and order | — | [DEFERRED] | Final navigation labels and order decided in Phase 2. |
| DEC-P1-14.1 | Q-10.1 Tagged product out of stock | B | [DECIDED] | Hotspot remains visible with "Out of stock"; adding is disabled. |
| | | | [OPEN] | Behaviour when **every** tagged item in a look is unavailable. |
| DEC-P1-14.2 | Q-10.2 Variant and size selection | B | [DECIDED] | Inline selection in the look panel. |
| | | | [OPEN] | Detail: colour pre-set to the tagged variant, size required, colour change via the PDP. |
| DEC-P1-14.3 | Q-10.3 Individual items vs whole look | C | [DECIDED] | Both: individual add and "Add selected items". |
| DEC-P1-14.4 | Q-10.4 Partial look availability | C | [DECIDED] | Available items are added with a clear added/skipped summary; nothing is skipped silently. |
| DEC-P1-14.5 | Q-10.5 Looks and placement | A | [DECIDED] | **Four looks** in the MVP; **homepage placement**; **`/looks` index and `/looks/[slug]` pages**; **PDP "Featured in this look" links**. |
| | | | [OPEN] | Number of looks shown on the homepage; maximum hotspot count; accessible list alternative; other detailed behaviour. |

### 2.5 Commerce policies

| ID | Question | Ruling | Status | Recorded scope |
|---|---|---|---|---|
| DEC-P1-17 | Q-13 Shipping structure | Flat rate per zone | [DECIDED] | Structure only. |
| | Q-13 Values | — | [DEFERRED] | Actual rates, free-shipping threshold, delivery-time values and zone mapping. The illustrative figures from the Step 2 proposal are **not** approved. |
| | Q-13 Delivery options | — | [OPEN] | Whether only standard delivery is offered. |
| DEC-P1-18 | Q-14 Contact route | Contact information page only | [DECIDED] | **No contact form and no admin submissions inbox** in the MVP. |
| | Q-14 Returns and cancellation | — | [OPEN] | Returns/exchange terms; customer cancellation of unpaid orders; admin-only cancellation of paid orders. |

### 2.6 Platform, governance and privacy

| ID | Question | Ruling | Status | Recorded scope |
|---|---|---|---|---|
| DEC-P1-16 | Q-12 Production delivery of admin-uploaded media | Deferred | [DEFERRED] | Decided at the Phase 11 gate under ADR-0006. |
| DEC-P1-15 | Q-11 Requirement ID scheme | B | [DECIDED] | PRD uses `FR-###`, `NFR-###`, `AC-###.#`; feature specs refine as `FR-##.##`; `PR-###` retired. |
| | Q-11 CR-001 | — | [OPEN] | Editing `specs/README.md` requires separate owner authorisation of CR-001. |
| DEC-P1-20 | Q-16 Portfolio reviewer admin visibility | A | [DECIDED] | Recorded walkthrough and screenshots only. No shared login, temporary access or read-only role. |
| DEC-P1-22a | Q-18 Assumptions | A-1 to A-7 approved | [DECIDED] | A-1 Sri Lanka delivery only · A-2 order information always available in the app · A-3 one discount code per order · A-4 campaign video as a static file in `public/` · A-5 Try-On hidden on Kids products (a v2.x safeguard while Kids is deferred) · A-6 PDPA No. 9 of 2022 as privacy reference, not legal advice and no compliance claim · A-7 manual refund and chargeback recording. |
| DEC-P1-22b | Q-18 Scope moves to v2.x | Approved | [DECIDED] | Newsletter; homepage section-order builder; Staff role. |
| | Q-18 Proposed exclusions | — | [OPEN] | The "Proposed additions" exclusion list in Step 1 Rev 4 §1.4 has not been ruled on. |
| DEC-P1-23 | Q-19 Retention schedule | Remains provisional | [PROVISIONAL] | All retention periods and deletion/anonymisation rules, including order anonymisation on account deletion and the 7-day unverified-account clean-up. |
| | Q-19 Other items | — | [OPEN] | Whether no cookie-consent banner is needed; demo-data notice in the privacy policy. |
| DEC-P1-24 | Q-20 Commercial-readiness checklist | A | [DECIDED] | Kept as a PRD appendix; **required before any commercial deployment**. |
| | Q-20 v2.0 release-gate items | — | [OPEN] | Whether "demo labels present" and "sandbox enforced" are the only v2.0 release-gate items. |

---

## 3. Dependencies and consistency

1. **DEC-04 remains deferred.** Resend can deliver only to the owner's verified address. Consequences:
   - *Verification (DEC-P1-05/06):* on deployed environments only the owner's address can complete email/password registration; others must use Google sign-in, which is itself limited to listed test users while the consent screen is in Testing (DEC-P1-08).
   - *Password reset (DEC-P1-07):* reset links cannot reach non-owner addresses.
   - *Customer email (DEC-P1-10):* order, payment and status emails are recorded in the outbox but not delivered; customers rely on in-app information (A-2) and guest order access (DEC-P1-11).
   - None of this is a workaround; all of it becomes fully functional if DEC-04 is approved. Guest checkout does not depend on email (DEC-P1-02).
2. **DEC-P1-09 (Q-5 C + D) depends on DEC-P1-11 (Q-7).** Option C uses the G-a secret link as proof of possession; G-b codes are not approved and cannot be used to claim orders. Option D is a linking step, not an access mechanism. Under DEC-P1-05, D works for Google users and for verified email/password users.
3. **Q-7 expiry is fixed** at 180 days from order creation and is not extended by status updates. Recovery of access to unclaimed guest orders after expiry is [OPEN].
4. **Q-7 security details still require detailed specification and testing [OPEN]:** token generation (entropy, encoding), hash-only storage, revocation and regeneration (including any admin regeneration and its audit entry), rate limiting and uniform responses, PII masking on the guest view, `Referrer-Policy`, and G-c cookie signing, scope and lifetime. These belong to the Phase 4 security specification and threat model (proposed RISK-22).
5. **Q-8 does not authorise full Try-On implementation.** The Phase 5 evaluation and explicit owner approval are still required (DEC-08, ADR-0005). The release-gate rule is [OPEN].
6. **Q-11 approves the ID scheme only.** It does not authorise editing `specs/README.md` (a Phase 0 file). CR-001 requires separate authorisation. Until then, Phase 1 documents use the approved scheme and note that CR-001 is pending.
7. **Q-12 remains [DEFERRED]** until the Phase 11 gate; ADR-0006 is unchanged.
8. **Q-13 actual rates, threshold and delivery values remain undecided [DEFERRED].**
9. **Q-15 final navigation labels and order belong to Phase 2 [DEFERRED].**
10. **Q-19 retention periods and deletion/anonymisation rules remain [PROVISIONAL].** The 180-day guest credential expiry is separately [DECIDED] (DEC-P1-11a).
11. **Phase 0 is unchanged:** roadmap, ADR-0001 to ADR-0006, DEC-01 to DEC-15, feature catalogue, domain inventory, `specs/README.md`, `specs/CHANGELOG.md`, `specs/traceability.md` and all other Phase 0 documents.

---

## 4. Scope confirmation

### 4.1 Moved to v2.x [DECIDED]
- Newsletter (DEC-P1-22b)
- Homepage section-order builder (DEC-P1-22b)
- Staff role (DEC-P1-22b)
- Kids category (consequence of DEC-P1-19)

### 4.2 MVP scope effects [DECIDED]

| Area | MVP scope |
|---|---|
| Guest order access | Secret link (G-a) + signed device cookie (G-c); fixed 180-day expiry from order creation |
| Guest order claiming/linking | Claim via secret link (C); sign in/register on the confirmation page (D); no email-match linking |
| Contact | Contact information page only; no contact form; no admin submissions inbox |
| Shop the Look | Four looks; homepage placement; `/looks` and `/looks/[slug]`; PDP "Featured in this look" links; behaviours 10.1(b), 10.2(b), 10.3(c), 10.4(c) |
| Try-On | Hero slide 2, `/try-on` information page and secondary links on eligible adult-garment PDPs, all leading to the honest unavailable state; no provider abstraction; no personal-image infrastructure; entry-point visibility flag only |
| Portfolio reviewers | Recorded walkthrough and screenshots only |

### 4.3 Change requests required later (not drafted; each needs separate owner approval)

| CR | Subject |
|---|---|
| CR-001 | ID scheme update in `specs/README.md` (DEC-P1-15) |
| CR-002 (candidate) | Phase 0 roadmap and feature catalogue alignment: v2.x moves (newsletter, section builder, Staff role, Kids) and Try-On scope wording under DEC-P1-01 and DEC-P1-12 |
| CR-003 (candidate) | Domain inventory wording "can be linked by verified email", to align with DEC-P1-09 |
| CR-004 (candidate) | Phase 0 checklist still showing approval "pending" after PR #6 merged |

---

## 5. Unresolved items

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

---

## 6. Revision history

| Version | Date | Change | Approved by |
|---|---|---|---|
| 1.0 | 2026-12-02 | Register created from the owner's Step 2 rulings and the owner's clarifications on Q-2, Q-8, Q-10.5 and Q-17 | Owner (register approved with clarifications, 2026-12-02) |
