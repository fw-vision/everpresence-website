# everpresence-website

The public brand website for **EverPresence Advocates**: a venture that helps governments, communities, and stewards seat places and phenomena as first-class citizens in decision-making.

- **Domain:** everpresence.ca
- **Stack:** Astro 5 (static) + React islands + Tailwind 4, deployed to GitHub Pages via bun.

## Develop

```bash
bun install
bunx astro dev      # local dev (do not leave running in automation)
bunx astro build    # static build to dist/ (exit 0 = compiles)
```

## Structure

- `src/pages/` - the six pages (home, approach, precedent, presence-assembly, about, contact).
- `src/components/` - Astro components + `widgets/` React islands (EntityVoices, PresenceFlow).
- `src/styles/global.css` - design tokens (the five-element accent system).
- `docs/` - agent context and design docs. Start with `AGENTS.md`, then `docs/brand/DESIGN.md`.

## Notes

This repository is public. Brand direction lives in `docs/`. Writing style: Canadian spelling, no em-dashes. Design reference: INVERSA (inversa.com), extended into a five-element accent system (Life, Water, Air, Land, Fire).
