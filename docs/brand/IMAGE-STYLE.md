# EverPresence Advocates - Image Style Bible

> Locked visual language for all imagery. Every generated or commissioned asset matches this seed. The specific per-asset generation prompts and Cursor handoff briefs live in `docs/plans/` (gitignored, private). This document is the public-safe style bible.

Reference class: INVERSA (inversa.com) full-bleed aerial and satellite earth photography, treated as the surface rather than decoration. Naturalistic colour carries the only chromatic weight; overlaid UI stays monochrome plus one lead element accent.

## Two image families

### Family A: Natural-entity photography (full-bleed)

The atmospheric backbone. Rivers, watersheds, coastlines, mountains, terrain, forests, and atmospheric phenomena (jet streams, cloud systems), shot or rendered as aerial and satellite earth imagery. Edge-to-edge, no border, no radius, no overlay chrome.

**Master style seed (public-safe summary):**

```
Aerial and satellite earth photography of a single natural entity (river,
watershed, mountain, forest, or atmospheric phenomenon). Naturalistic colour
grade (water blues, earth ochres, forest greens) on a near-black frame that
matches canvas #13140e at the edges. High detail, calm, documentary, no people,
no built infrastructure dominating the frame, no text overlay baked in. The
photograph is the surface; UI sits on top in monochrome plus one element accent.
```

**Element grade cue per subject:**

| Subject | Lead element | Grade cue |
|---------|-------------|-----------|
| River, watershed, coast | Water | cool aqua-cyan highlights |
| Mountain, terrain, soil | Land | warm ochre-clay midtones |
| Jet stream, airshed, cloud | Air | pale sky, faint violet cast |
| Forest, wetland, living system | Life | lime-green foliage note |
| Wildfire, disturbance | Fire | rationed orange, used sparingly |

### Family B: Steward-with-equipment SVG diagrams

Restrained line-art illustrations of stewards holding equipment (sensors, instruments, field gear) who represent a natural entity. These humanise the representation mechanism: a person carrying a place's voice into the process.

**Style seed (public-safe summary):**

```
Minimal line-art SVG, single-weight strokes in bone vellum (#f4f3e8) on
obsidian (#13140e). A steward figure holding field equipment (a sensor, an
antenna, a monitoring instrument) that connects to the natural entity behind
them. One element-accent highlight per figure (the entity's colour). Flat, no
shading, no gradients beyond a single accent line. Instrument-panel clarity,
not cartoon. Suggests measurement and care, not surveillance.
```

## Formats and paths

| Role | Aspect | Path pattern |
|------|--------|--------------|
| Hero plates (full-bleed) | 16:9 | `public/images/entities/hero-{element}.webp` |
| Entity portraits | 4:3 or 1:1 | `public/images/entities/{entity}.webp` |
| Steward diagrams | 1:1 or 4:3 SVG | `public/images/stewards/steward-{element}.svg` |
| Section bands | 21:9 | `public/images/bands/band-{topic}.webp` |

## Consistency technique

1. Generate one hero plate per element first; approve the grade.
2. Use the approved plate as the reference image for that element's siblings.
3. Reuse the master seed verbatim; change only the subject sentence.
4. Real photography and commissioned illustration drop into the same filenames and crops later.

## Forbidden

- Stock lifestyle, smiling-engineer imagery, corporate handshake shots.
- Busy collage, floating UI stickers over photos, drop shadows.
- Surveillance framing (the steward cares for the entity; they do not spy on it).
- More than one element accent in a single image.
- Pure black frames; match the olive-cast obsidian.
- Baked-in text or logos in the photography.

## Placeholder convention

Until real assets exist, each image slot uses the `<Placeholder>` component, which renders a framed box with the asset role and a short brief. The full generation prompt for each slot lives in `docs/plans/image-prompts.md` (gitignored). On the live draft, placeholders communicate the intended shot without shipping "almost-right" imagery.
