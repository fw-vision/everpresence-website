# ADR 0002 - Standalone stack, no private packages

## Status
Accepted

## Context
The repository is public. Some constellation sites depend on private `@fw-vision/*` packages, which require an auth token and prevent clean public builds and contributor onboarding.

## Decision
Keep the stack standalone: Astro 5, `@astrojs/react`, `@astrojs/sitemap`, Tailwind 4 via `@tailwindcss/vite`, React 19, TypeScript. No private packages. Vite pinned via `overrides`. Package manager is bun.

## Consequences
- `bun install` and `bunx astro build` work with no token, in CI and for any contributor.
- Design tokens are defined locally in `src/styles/global.css` rather than imported from a shared package. The tokens are documented in `docs/brand/DESIGN.md` so drift is visible.
- If a shared design system emerges later, migrate deliberately; do not couple this public repo to private infrastructure.
