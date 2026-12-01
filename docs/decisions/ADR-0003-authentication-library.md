# ADR-0003 — Authentication library

- **Status:** **Accepted** (owner, 2026-12-02; DEC-02)
- **Date:** 2026-12-02
- **Traces to:** Brief §5E and §6 ("Use Auth.js"), RISK-04

## Context (facts verified 2026-12-02)
- `next-auth` npm `latest` = **4.24.15**. Auth.js v5 is published only as **`5.0.0-beta.32`** and has never been tagged stable. Its peerDependencies accept `next ^16`.
- In September 2025, Auth.js maintenance moved to the Better Auth team. Public statements describe it as security and critical fixes going forward, with Better Auth recommended for new projects.
- Auth.js Credentials provider: the library intentionally does not provide registration, email verification or password reset for credentials. It requires the **JWT session strategy** when credentials are used, so instant server-side session revocation needs extra work.
- `better-auth` **1.7.29** is stable. It has built-in email/password with configurable hashing (Argon2id via `@node-rs/argon2`), email verification, password reset, Google OAuth, DB sessions with revocation, a Drizzle adapter, rate limiting and a Next.js integration. It is listed in the Next 16 docs' auth library list.
- Next 16 renamed `middleware.ts` → `proxy.ts`. Several Auth.js docs still reference middleware.

## Options considered
| Option | Pros | Cons |
|---|---|---|
| **A. Auth.js v5 (beta) + Drizzle adapter** | What the brief asked for; widely known; Google provider trivial | Beta forever, maintenance-only; we hand-build register/verify/reset/revocation; JWT sessions with credentials |
| **B. Better Auth 1.7 + Drizzle adapter** | Stable and maintained; all required flows built in; DB sessions; Argon2id pluggable; admin/role plugins | Deviates from the brief's named library; another library to learn |
| C. Hand-rolled (jose / iron-session per Next docs) | Full control | Most security-sensitive code written by hand |

## Recommendation
**Option B (Better Auth)**, for security posture and maintenance. If you want Auth.js specifically (for example for CV or keyword reasons), Option A is workable. We would then specify and test our own verification, reset and session-revocation flows, and pin the exact beta version.

Either way, auth stays behind the `identity` module interface (`getSession`, `requireUser`, `requireRole`), so the choice doesn't leak into features.

## Decision
**Better Auth 1.7.x with its Drizzle integration** (owner-approved 2026-12-02). The configuration is as follows:
- Email/password, with Argon2id hashing via `@node-rs/argon2` configured as the password hasher.
- Email verification and password reset.
- Google OAuth.
- Database-backed sessions, so sessions can be revoked.
- A role field for RBAC.

The exact patch version is pinned at installation in Phase 5/8, after re-checking the release notes and Next.js 16 / `proxy.ts` compatibility.

## Consequences
- The brief's original wording ("Use Auth.js") is superseded by this decision. Specs reference Better Auth.
- Auth stays behind the `identity` module interface (`getSession`, `requireUser`, `requireRole`), so features never import the library directly.
- Auth tables are owned by the `identity` module and generated through the Drizzle adapter schema. They are reviewed in the Phase 3 data-model spec.
- Production email verification depends on DEC-04 (domain, deferred). Until a domain is approved, verification and reset emails can only be sent to the owner's own Resend-verified address in development.
