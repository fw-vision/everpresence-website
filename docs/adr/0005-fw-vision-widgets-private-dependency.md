# ADR 0005 - FW.VISION widgets as a private package dependency

## Status
Accepted (amends ADR 0002)

## Context
The Future page maps EverPresence's Indigenous data-sovereignty adoption trajectory on the FW.VISION ForesightScope: a foresight instrument (history tube converging at the present, a future cone with horizon rings, and named preferred and off-ramp trajectories). Rebuilding that instrument bespoke would diverge from the canonical FW.VISION visual language and duplicate a maintained widget.

The widget ships as `@fw-vision/widgets`, published to GitHub Packages (a private registry). ADR 0002 originally kept this repository free of private `@fw-vision/*` packages so it would build with no token. Reusing the real widget requires revisiting that.

The sibling `daicompute-website` is also a public repository and consumes `@fw-vision/widgets` the same way, supplying the registry token at deploy time through a GitHub Actions secret. That precedent resolves the concern: a public repo can depend on a private package without exposing the token, as long as the token is never committed and is injected only in CI.

## Decision
Depend on `@fw-vision/widgets@0.3.1` (plus its `d3` peer) directly, matching daicompute:

- `.npmrc` points the `@fw-vision` scope at `https://npm.pkg.github.com` and reads the token from the `GITHUB_TOKEN_FWVISION` environment variable. The token is never committed.
- `scripts/check-packages-auth.mjs` verifies the token and registry reachability before install, failing fast with a clear message and never printing the token.
- The deploy workflow adds `packages: read`, runs under the `github-pages` environment, and maps the `FWVISION_PACKAGES_TOKEN` secret into `GITHUB_TOKEN_FWVISION` for the auth-check, install, and build steps.
- The ForesightScope renders with `client:only="react"` (it is d3 and DOM heavy; it does not server-render).

## Consequences
- A local build and CI both require a GitHub Packages read token for `@fw-vision/*`. This is the deliberate exception to ADR 0002's standalone rule, scoped to this one dependency and justified by reuse of the canonical foresight instrument.
- A contributor without the token cannot build the Future page path. Document the token requirement in the README and AGENTS.md.
- The token lives only in the `github-pages` environment secret `FWVISION_PACKAGES_TOKEN` and in a local developer environment variable. It is never committed; `.npmrc` interpolates it at install time.
- If the widget API changes, pin or bump the version deliberately. The scenario data in `src/data/foresight.ts` is typed as a superset so it compiles across minor widget versions.
