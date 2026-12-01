# ADR-0001 — Modular monolith on Next.js 16 App Router

- **Status:** Proposed — approved in principle by owner on 2026-12-02 (final with the corrected Phase 0 sign-off)
- **Date:** 2026-12-02
- **Traces to:** Brief §6 ("modular monolith, not microservices"), RISK-08

## Context
VÉRON is a single-developer portfolio e-commerce platform on free tiers (Vercel Hobby, Neon Free). The repo is already on Next.js 16.4.6 App Router with React 19.3. Next 16 provides Server Components, Server Actions, Route Handlers and `proxy.ts`, which is enough for the storefront, the admin and the webhook endpoints.

## Options considered
| Option | Pros | Cons |
|---|---|---|
| **Modular monolith in one Next.js app** | One deploy, one CI, shared types, simplest ops, fits Hobby | Discipline needed to keep module boundaries |
| Separate API (Express/Nest) + Next frontend | Clear API boundary | Two deploys and two hosting bills, CORS/auth duplication, no free host for an always-on API |
| Microservices | Independent scaling | Out of proportion for the scale; operational cost |

## Decision
One Next.js application with domain modules under `src/modules/<domain>/{domain,application,infrastructure}`. Routes stay thin, modules communicate only through `application/`, and each table is owned by exactly one module.

## Consequences
- Lint rules (restricted import paths) and code review enforce boundaries.
- A module could later be extracted (try-on is the likeliest) because it is reached only through an interface.
- Long-running work (try-on generation) must be async and job-based, because serverless functions have execution time limits.

## Verification
Import-boundary lint rule in CI; architecture review at the end of Phase 3.
