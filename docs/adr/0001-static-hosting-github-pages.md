# ADR 0001 - Static hosting on GitHub Pages

## Status
Accepted

## Context
The EverPresence website is a brand and demonstration site: a small number of content pages plus two interactive client-side widgets. It has no server-side data, no authentication, and no per-request logic. It is a public repository in the fw-vision GitHub organisation, matching its sibling Studio websites.

## Decision
Host as a static site on GitHub Pages, built with Astro `output: "static"` and deployed via a GitHub Actions workflow (`.github/workflows/deploy.yml`) using bun. Custom domain everpresence.ca via `public/CNAME`.

## Consequences
- Zero hosting cost, simple deploy, matches the aurora-nyxus-website sibling pattern.
- Interactive elements run as client-side React islands (`client:visible`), no server needed.
- Any future dynamic need (form submission, live data) requires an external service or a re-platform; acceptable for a brand site.
