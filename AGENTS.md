# everpresence-website - Agent Context

> Read by AI coding agents (Cursor, opencode, etc.) on every session. START HERE. Keep concise and current.

## What this project is

The public brand website for **EverPresence Advocates**, a for-profit advocacy and consulting venture that helps governments, communities, and stewards **seat places and phenomena as first-class citizens in decision-making**. It designs the inclusion process, builds the stewarded AI agents that carry a place's interests into deliberation (oracle-as-a-service), and champions the practice.

- **Domain:** everpresence.ca (everpresence.com is available-premium, a future upgrade)
- **Posture:** pre-incorporation, concept and validation stage. This site is a draft that evokes the brand and demonstrates the interaction feel.

The neutral transparency platform EverPresence builds on is **CitizenPOV's Presence Assembly** capability (owned by Amanda Wu). EverPresence advocates; CitizenPOV stays neutral. The two are firewalled by ownership and function.

This repository is **public**. Do not include private information (see Privacy firewall). Brand and content direction come from `docs/` and the parent CITAble workspace at `../..`; do not invent positioning.

Before changing positioning, legal framing, partnership language, or public claims, read `../../OVERVIEW.md`, `../../indicators-strategy/strategy.md`, and `../../brand/voice.md`. Use the project `docs/` for implementation-specific design and public-safe positioning.

## Read next (in this repo)

| Doc | Purpose |
|-----|---------|
| `docs/brand/DESIGN.md` | The design spec. INVERSA-derived dark command console + the five-element accent system. Read before any UI work. |
| `docs/brand/IMAGE-STYLE.md` | Locked visual seed for the two image families (natural-entity photography; steward-with-equipment SVG diagrams). |
| `docs/brand/voice.md` | Advocacy voice (conviction, credibility, warmth; grounded in legal precedent). |
| `docs/strategy/positioning.md` | The process-of-inclusion white space, the two-entity firewall (public-safe). |
| `docs/adr/` | Architecture decisions (static hosting, standalone stack, INVERSA-derived elemental theme, entity-perspective IA, FW.VISION widgets private dependency). |
| `docs/plans/` | Local build-spec prompts, image-generation prompts, Cursor handoff briefs. GITIGNORED. Not published. |

## Privacy firewall (critical - public repo)

NEVER surface in this repo or on the site:
- Founder ownership splits, shared-IP arrangements, or the unresolved concept-provenance between Francis Wang, Erin Trochim, and Kimberly Yazzie.
- CitizenPOV internal detail beyond the public partnership framing.
- Any vault `_journal` / `_legal` content, or CITAble Business Index internal scores.
- Image-generation prompts and Cursor handoff briefs (these live in `docs/plans/`, gitignored).

Everything web-facing is drawn only from public-safe brand, strategy, and precedent framing.

## Verification (critical)

- **Build:** `bunx astro build` (terminates; exit 0 = compiles). Use bun.
- **Install:** `bun install`. Requires a GitHub Packages read token for `@fw-vision/widgets` (the ForesightScope on the Future page). Set `GITHUB_TOKEN_FWVISION` locally; CI reads the `FWVISION_PACKAGES_TOKEN` secret. Run `bun run check:packages` to verify the token before installing. The token is never committed; `.npmrc` interpolates it at install time. See ADR 0005.
- **Dev smoke only:** if you must run `bunx astro dev`, start it in a background job, wait ~9s, capture output, then kill it. NEVER leave a dev server running; it blocks the session.
- A successful build proves code compiles. Visual verification is manual.

## Tech stack

| Concern | Choice |
|---------|--------|
| Framework | Astro 5.13 (static output) |
| Styling | Tailwind 4 via `@tailwindcss/vite` (CSS `@source`, no JS config) |
| Islands | `@astrojs/react` for interactive widgets (EntityVoices, PresenceFlow), `client:visible` |
| Vite | Pinned via `overrides: { "vite": "npm:vite@^7.1.5" }` |
| Dependencies | Mostly self-contained. One private package: `@fw-vision/widgets` (the ForesightScope) via GitHub Packages, token-gated. See ADR 0005. |
| Hosting | GitHub Pages (static) via `.github/workflows/deploy.yml` (bun) |
| Package manager | bun |

## Directory map

```
src/
  layouts/Main.astro          Head + Nav + Footer + scroll-reveal observer
  pages/
    index.astro               Home: overlaid hero "Places have standing", attention asymmetry, three-part offer, Hear the Elements (EntityVoices), PresenceFlow, delivery-via-Presence-Assembly, CTA
    approach.astro            The inclusion process (steward -> agent -> representation logic), FPIC/consent, the CITAble Business Index credibility layer
    precedent.astro           Rightsholding precedents (Whanganui, Atrato, Magpie River, Mar Menor) as scannable evidence
    presence-assembly.astro   The delivery platform, the advocacy/neutral firewall, stance-to-policy
    about.astro               (redirects to /team)
    team.astro                Origin, conviction, two-entity model, co-originator business cards
    contact.astro             mailto + partner enquiry paths (cards live on Team)
  components/
    Nav.astro, Footer.astro, Wordmark.astro
    PageHeader.astro, Placeholder.astro, DataTag.astro, ElementTag.astro
    FullBleedImage.astro, FeatureCard.astro, BusinessCard.astro
    widgets/
      EntityVoices.tsx        Hear the Elements: selectable Water/Land/Air/Life/Fire; entity wireframe SVGs with elemental accent highlights for stance-to-policy; perspective and representation copy. React island.
      PresenceFlow.tsx        Animated SVG: entity -> steward -> stewarded agent (oracle) -> Presence Assembly pipeline -> policy record. React island.
  styles/global.css           EverPresence design tokens (@theme), five-element accents, self-hosted fonts, helpers
public/
  images/  (placeholder .webp / .svg), fonts/ (archivo, jetbrains-mono woff2), CNAME, robots.txt, favicon.svg
docs/                         brand/ (DESIGN, IMAGE-STYLE, voice), adr/, strategy/ (positioning), plans/ (GITIGNORED)
```

## The five-element colour system (important)

The site extends INVERSA's single-lime discipline into five elemental accents, one per class of represented entity, each at the same tactical-marker intensity on the near-black canvas. One element leads per section; Life is the default; Fire is rationed.

| Element | Token | Hex | Represents | Lead on |
|---------|-------|-----|------------|---------|
| Life | `--color-life` | `#ebfc72` | forests, plants, living systems | default, home hero, generic CTA |
| Water | `--color-water` | `#4fd6e0` | rivers, watersheds, coasts | precedent page, water entities |
| Air/Wind | `--color-air` | `#c7d3f2` | airsheds, jet streams | presence-assembly page, air entities |
| Land/Earth | `--color-land` | `#d69a52` | terrain, mountains, soil | approach page, land entities |
| Fire | `--color-fire` | `#f2622e` | disturbance/risk | rationed call-outs, alerts only |

Canvas `#13140e` (never pure black), text `#f4f3e8`, hairline `#404040`, muted `#84837b`.

## Working guidelines

1. **Dark-first field-terminal aesthetic.** INVERSA reference class. Flat, shadowless, near-zero radius (3.6px). Depth comes from colour contrast, not elevation.
2. **Editorial type does the work.** Archivo at compressed architectural sizes (58-72px, line-height 0.9, -0.03em). JetBrains Mono for every label, tag, coordinate, and button.
3. **One accent leads per section.** Do not scatter all five. Life is the default; Fire is rationed as the secondary emphasis.
4. **Full-bleed imagery is the surface.** Photos bleed edge-to-edge, no radius, no border, no overlay chrome.
5. **Canadian spelling; no em-dashes** (restructure the sentence). No "This is not X; it is Y" negation-then-assertion.
6. **Advocacy voice** (conviction, credibility, warmth), grounded in real legal precedent. Never hype. Never "give rights to nature"; we operationalise standing that law already recognises.
7. **Astro islands** only where interactive (the two widgets are `client:visible`).
8. **Placeholders are intentional.** `<Placeholder>` frames encode the next build brief; the generation prompt lives in `docs/plans/`.
9. **Precision on legal terms.** Keep personhood, standing, rights-bearing, and citizenship analytically distinct.

## Team (public-safe)

Three co-originators, all titled "Co-originator, Advocate": Francis Wang (`francis.wang@fw.vision`), Erin Trochim (`edtrochim@alaska.edu`), Kimberly Yazzie (`kimberly.yazzie@ubc.ca`). Do not surface ownership split or IP arrangements.

## Active build work

Presentable visual pass complete: self-hosted fonts, AI hero/band imagery, INVERSA Menu nav + overlaid home hero, Hear the Elements wireframes, QR cards, OG image. Further finetuning as needed.
