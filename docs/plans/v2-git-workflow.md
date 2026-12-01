# VÉRON 2.0 — Recommended Git Workflow

| | |
|---|---|
| **Document ID** | GIT-V2-00 |
| **Version** | 0.1 |
| **Date** | 2026-12-02 |
| **Phase 0 deliverable** | 15 Recommended Git workflow |

## 1. Branch model (continues the existing flow)

```
main      ← production (Vercel Production). Changed only by an approved PR from staging.
staging   ← integration + staging deployment. Changed only by PRs from short-lived branches.
  ├─ spec/<phase-or-fs>-<slug>      specification-only changes   e.g. spec/phase-01-prd
  ├─ feature/fs-<nn>-<slug>         implementation of an approved spec  e.g. feature/fs-02-hero-carousel
  ├─ fix/<slug>                     bug fixes
  ├─ chore/<slug>                   tooling, docs, deps   (current: chore/sdd-foundation)
  └─ spike/<slug>                   time-boxed experiments; never merged, findings go into docs
```

Both `main` and `staging` are protected on GitHub (verified via the public API). Recommended rules, which you can check or adjust in repo settings: require PR, require the `verify` status check, require a linear or merge-commit policy of your choice, block force-push and deletion.

## 2. Rules
1. **Spec before code:** a `feature/*` PR must link an **Approved** FS and list the `T-`/`TC-` ids it covers. Spec changes go in their own PR (or are clearly separated commits) so approval is explicit.
2. **Small PRs:** one task or a small group of tasks, ideally under ~400 changed lines excluding generated migrations and lockfile.
3. **Conventional Commits:** `feat(catalog): …`, `fix(payments): …`, `docs(sdd): …`, `chore(deps): …`, `test(e2e): …`. Reference ids in the body (`Refs: FS-13, T-13.04`).
4. **Never:** force-push to shared branches, rewrite published history, delete branches without approval, commit secrets or `.env*` (only `.env.example`), commit build output.
5. **Migrations:** generated SQL from Drizzle Kit is committed and reviewed. A migration is never edited after it has been merged to `staging`; a new one is added instead.
6. **Dependencies:** one purpose per PR, exact versions, with a changelog or compatibility note in the PR description.
7. **Agent rule (this project):** the AI assistant prepares changes but does **not** commit, push, merge, install dependencies or change Git/Vercel settings without your explicit permission at each phase.

## 3. Release flow (updated for DEC-01, owner decision 2026-12-02)
- **`main` = current production version and stays unchanged** during VÉRON 2.0 development. There are no interim or alpha promotions to `main`.
- **`staging` = VÉRON 2.0 development and integration.** Milestones are reviewed on the staging deployment, and pre-release tags (e.g. `v2.0.0-alpha.N`) may be placed on `staging` commits, with permission.

1. Phase or milestone complete on `staging` → QA checklist on the staging deployment → owner review gate.
2. v2.0 release candidate → all Phase 13 release gates passed → **explicit owner approval**.
3. PR `staging → main` titled `release: v2.0.0`, with a summary of the specs delivered. After merge, Vercel deploys production. Tag `v2.0.0` on `main` (with permission).
4. Hotfix after release: `fix/*` from `main` → PR to `main` → back-merge `main → staging`. Before the release, `main` receives no changes unless the owner explicitly asks.

## 4. Environments
| Branch | Vercel | Database | Payments | Email |
|---|---|---|---|---|
| local | `next dev` | Neon dev branch (or local Postgres) | PayHere sandbox via tunnel | Resend to owner only |
| feature/* | Preview (protected) | Neon branch per preview (optional) | Disabled or fake | Disabled |
| staging | Staging alias (protected; PayHere notify access per DEC-15, open) | Neon `staging` branch | PayHere **sandbox** | Resend: owner address only until a domain is approved (DEC-04 deferred) |
| main | Production: **unchanged (original build) until the v2.0 release** | Neon `main` branch (from release) | PayHere **sandbox** in v2.0 (demo store) | Resend with a verified domain, only if DEC-04 is approved |
