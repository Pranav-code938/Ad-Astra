# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.

## Artifacts

### Ad Astra (artifacts/ad-astra)
- React + Vite frontend at `/`
- Marketing analytics tool for Meta Ads performance insights
- 3-page flow: Landing → Onboarding → Dashboard
- Uses wouter for routing
- Stores onboarding config in localStorage under `adAstraConfig`
- Uses @tanstack/react-query + generated hooks from `@workspace/api-client-react`

### API Server (artifacts/api-server)
- Express 5 backend at `/api`
- No database — all data is in-memory mock (no DATABASE_URL required)
- Routes:
  - `GET /api/ads/metrics` — current mock ad metrics
  - `POST /api/ads/analyze` — run rule engine + generate insight
  - `POST /api/ads/simulate` — simulate next day data + re-analyze
- Rule engine in `src/lib/adEngine.ts`
  - Flags: High CPA, CTR Drop, Audience Fatigue, Low Conversion Efficiency
  - Health status: GOOD / AVERAGE / POOR based on flag count
  - Dynamic insight + recommended actions generated from flags
