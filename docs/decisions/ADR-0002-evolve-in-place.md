# ADR-0002 — Evolve the existing Next.js repository in place

- **Status:** Proposed — approved in principle by owner on 2026-12-02 (final with the corrected Phase 0 sign-off)
- **Date:** 2026-12-02 (consequences revised 2026-12-02 after the owner's DEC-01 decision)
- **Traces to:** Brief §6 and §12, AUD-V2-00 §0

## Context
The brief assumed a Vite app needing migration. The audit shows the Vite → Next.js migration is complete on `staging` (PRs #3–#5), with current framework versions (Next 16.4.6, React 19.3.1, TS 6.0.3, Tailwind 4.3.5), green CI, branch protection and protected approved imagery. The current UI is a single client-rendered page with demo state, which is not a suitable base for v2 features.

## Options considered
| Option | Pros | Cons |
|---|---|---|
| **Keep the repo and tooling, rebuild the application layer feature by feature** | Keeps CI, history, protected images, QA evidence and Vercel wiring; incremental; reviewable PRs | Legacy and new code coexist briefly |
| Fresh `create-next-app` in a new folder or repo | Clean slate | Throws away working CI and deploy config; image provenance and history fragmented; re-does solved setup |
| Long-lived `v2` branch merged at the end | Staging stays on the old site | Huge late merge; drift; harder review |

## Decision
Keep the repository and its toolchain. Build v2 on short-lived feature branches into `staging`. Remove legacy components in the same PR that replaces them. Promote to `main` only at approved milestones.

## Consequences
- `staging` shows work in progress between milestones, which is acceptable for a portfolio.
- Dependency upgrades are deliberate and per-PR, never blanket.
- **Branch and environment roles (owner decision DEC-01, 2026-12-02):**
  - `main` = the current production version, which stays **unchanged** (it still serves the original build).
  - `staging` = VÉRON 2.0 development and integration.
  - There are **no interim promotions** of `staging` to `main`. `staging → main` happens once, for the v2.0 release, after all release gates pass (Phase 13–14) and the owner approves explicitly.
- *History:* Phase 0 originally recommended promoting the parity-verified Next.js `staging` to production immediately. The owner rejected this on 2026-12-02.
