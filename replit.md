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

## Frontend App (aida-app)

- **Artifact**: `artifacts/aida-app` — React + Vite, served at `/`
- **Font**: DM Sans (Google Fonts)
- **Primary accent**: #6B4EFF (deep violet)
- **Theme**: Fully light theme, no dark backgrounds
- **Pages**:
  - `/` — Landing page
  - `/platform` — Platform page (how it works, content types)
  - `/solutions` — Solutions page (problems + before/after comparison)
  - `/pricing` — Pricing page (3 plans + feature table)
  - `/resources` — Resources page (guides, case studies, brief library)
  - `/dashboard` — Command Center (brief input, quick templates, recent campaigns)
  - `/login` — Login page
  - `/signup` — Signup page
- **Components**: `Navbar.tsx`, `Footer.tsx`
- **Logo**: `public/aida-logo.png`

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
