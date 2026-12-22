# ADR 0001: Light 3-Part Monorepo and Local UI Primitives (YAGNI)

- **Status:** Accepted
- **Date:** 2026-12-22

## Context

GateFlow requires shared, framework-independent business logic (money math, discount pricing, checkout state machine) and shared Zod contracts between the Next.js web application now and a planned Expo mobile scanner later. At the same time, premature package fragmentation adds configuration overhead, build-watch complexity, and unused abstractions when there is only one web consumer.

## Decision

1. Structure `gateflow/` as a light 3-part `pnpm` + Turborepo monorepo:
   - `apps/web` — Next.js application
   - `packages/contracts` — Shared Zod schemas and API error contracts
   - `packages/domain` — Pure TypeScript domain logic with zero runtime dependencies
2. Treat `packages/contracts` and `packages/domain` as Just-in-Time (JIT) internal packages exporting `./src/index.ts` directly, transpiled by Next.js via `transpilePackages` and verified independently by `tsc --noEmit` and `vitest run`.
3. Keep UI primitives inside `apps/web/src/components/ui/` instead of creating `packages/ui`, and keep shared TypeScript and ESLint configurations at the repository root (`tsconfig.base.json`, `eslint.config.mjs`) instead of creating `packages/config`.
4. Enforce architectural boundaries (no cross-feature imports, no `src/server/**` imports from UI/features, pure `packages/domain`) via `eslint-plugin-boundaries`.

## Alternatives Considered

1. **Single Next.js repository without workspaces:** Simplest initial setup, but couples domain logic and contracts to `apps/web`, making future reuse in `apps/mobile` harder and weakening pure-domain isolation.
2. **Full 6+ package monorepo (`packages/ui`, `packages/config`, pre-built `dist/` packages):** Adds unnecessary tooling, extra build steps, and unused UI components for a single web consumer.

## Consequences

- **Positive:** Fast local iteration with zero internal build-watch step, clear separation of pure domain logic and contracts, and clean room to add `apps/mobile` later.
- **Trade-offs:** Each JIT package must maintain its own `typecheck` and `test` scripts because Next.js transpilation alone does not guarantee standalone package safety.
- **Revisit When:** A second web application needs to share the exact same React DOM UI primitives, or external consumers require published compiled packages.
