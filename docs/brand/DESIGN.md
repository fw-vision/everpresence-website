# EverPresence Advocates - Design Spec

> The canonical design specification for the EverPresence website. Read before any UI work. The implemented tokens live in `src/styles/global.css`; this document explains them and the rules that govern their use.

## Reference class

**INVERSA** (inversa.com): a dark conservation-tech command console. A near-black olive-cast canvas saturated with aerial earth imagery, warm off-white text, and a single vivid tactical-marker accent. The visual language is sparse, flat, and shadowless, with near-zero radius, generous negative space, editorial type at architectural sizes, and monospace for every label and telemetry annotation. The site reads as a field instrument, not a brochure.

EverPresence adopts this language wholesale and extends the single accent into a **five-element system**.

## Palette

### Canvas and neutrals (INVERSA, unchanged)

| Role | Token | Hex |
|------|-------|-----|
| Page canvas (olive-cast near-black; never pure black) | `--color-obsidian` | `#13140e` |
| Primary text (warm off-white paper) | `--color-vellum` | `#f4f3e8` |
| Hairline borders, dividers | `--color-iron` | `#404040` |
| Muted secondary text, placeholders | `--color-ash` | `#84837b` |

### Five elemental accents

Each accent represents a class of entity EverPresence helps seat in decision-making, tuned to the same tactical-marker intensity on the obsidian canvas. See the companion brand doc (elemental colour system) for the full legend.

| Element | Token | Hex | Represents | Leads on |
|---------|-------|-----|------------|----------|
| Life | `--color-life` | `#ebfc72` | forests, plants, living systems | default, home hero, generic CTA |
| Life (deep stop) | `--color-life-deep` | `#bacd31` | gradient fade shade | lime gradients |
| Water | `--color-water` | `#4fd6e0` | rivers, watersheds, coasts | precedent page, water entities |
| Air/Wind | `--color-air` | `#c7d3f2` | airsheds, jet streams | presence-assembly page, air entities |
| Land/Earth | `--color-land` | `#d69a52` | terrain, mountains, soil | approach page, land entities |
| Fire | `--color-fire` | `#f2622e` | disturbance/risk | rationed call-outs, alerts |

**Discipline:** one element leads per section. Life is the default. Fire is the rationed secondary emphasis (alerts, off-ramp call-outs, a single high-urgency CTA), never a section surface. Each accent is tuned to the same perceived saturation, so the lead is chosen by context, not loudness.

## Typography

| Family | Token | Role | Substitute note |
|--------|-------|------|-----------------|
| Archivo | `--font-display` | Display and body; the brand's editorial voice | Stands in for INVERSA's commercial NB International Pro. Alternatives to try if licensed: SF Old Republic, Armegoe. Swap is a one-line change in `@theme`. |
| JetBrains Mono | `--font-mono` | Every label, tag, coordinate, button, telemetry annotation | Per INVERSA. |

### Scale (compressed editorial; INVERSA minor third)

| Role | Class | Size | Line height | Tracking |
|------|-------|------|-------------|----------|
| display | `.display` | clamp to 72px | 0.9 | -0.03em |
| heading | `.heading` | clamp to 58px | 1.06 | -0.03em |
| subheading | `.subheading` | 29px | 1.28 | -0.02em |
| body | (html base) | 18px | 1.62 | -0.03em |
| caption/label | `.label` | 13px | 1.2 | +0.04em, uppercase, mono |

Apply -0.03em tracking to all Archivo text regardless of size; the tracking is part of the voice. Never set body below 18px. Never centre body text; editorial flow is left-aligned throughout.

## Shape and space

- **Radius:** 3.6px (`--radius-mark`) for tags, inputs, buttons. Cards are 0px. Never exceed 3.6px.
- **Elevation:** none. The system is deliberately shadowless. Depth is colour contrast and type scale.
- **Section gap:** 56-104px (`.section` uses `clamp(3.5rem, 10vw, 6.5rem)`). Separate sections with whitespace, not dividers or background shifts.
- **Max width:** 1200px (`.wrap`). Full-bleed imagery uses `.bleed` (100vw).

## Components (implemented)

| Component | Role |
|-----------|------|
| `Nav.astro` | Sticky, translucent-blur nav; wordmark left, mono links right; active state in Life |
| `Footer.astro` | Hairline-topped footer; wordmark, tagline, mono links, meta |
| `Wordmark.astro` | Ever + Presence (Presence in the lead accent) |
| `PageHeader.astro` | Interior page header: mono eyebrow label, heading, lede |
| `DataTag.astro` | Survey-marker tag; mono uppercase, per-element border colour |
| `ElementTag.astro` | Element legend chip (colour swatch + element name) |
| `Placeholder.astro` | Framed placeholder encoding the image build brief inline |
| `FullBleedImage.astro` | Edge-to-edge image band, no chrome, optional caption |
| `FeatureCard.astro` | Content block on canvas; no card chrome, hairline optional |
| `BusinessCard.astro` | Digital business card for the team (mailto/tel, accent rule) |

### Interactive islands (React, `client:visible`)

| Island | Role |
|--------|------|
| `EntityVoices.tsx` | Selectable entities (Water/Land/Air/Life/Fire). Each reveals its perspective, how it is represented (steward + stewarded agent), and a stance-to-policy trace. Leads with its element accent. |
| `PresenceFlow.tsx` | Animated SVG mechanism: entity to steward to stewarded agent (oracle) to Presence Assembly pipeline to policy record. |

## Motion

- Scroll-reveal: `.reveal` elements fade and rise into view via an IntersectionObserver in `Main.astro`. Respects `prefers-reduced-motion` (content is visible by default when reduced motion is set).
- Interactions are quiet: 160ms ease on hover, 600ms ease on reveal. No bounce, no parallax excess. The field-terminal feel is calm and precise.

## Imagery

Full-bleed natural-entity photography (rivers, mountains, jet streams, aerial and satellite earth) allowed to carry the only naturalistic colour in the system, with overlaid UI kept monochrome plus the lead element accent. Plus restrained SVG diagrams of stewards holding equipment (line-art in vellum on obsidian, element-accent highlights). See `IMAGE-STYLE.md`. No product screenshots, no stock lifestyle, no busy collage.

## Do and Don't

**Do:** lead each section with one element accent; keep Life as default; ration Fire; let photos bleed edge-to-edge; set every label in mono; hold 3.6px radius; space sections with whitespace.

**Don't:** add shadows; introduce a colour outside the five elements plus neutrals; use pure black canvas; round beyond 3.6px; centre body text; scatter all five accents in one view; use hype language.

## Domain

Primary: everpresence.ca (set in `astro.config.mjs` `site` and `public/CNAME`). everpresence.com is available-premium, a future upgrade; if acquired, update both and add a redirect.
