# EverPresence Advocates - Image Style Bible

> Locked visual language for all imagery. Every generated or commissioned asset matches this seed. The specific per-asset generation prompts and Cursor handoff briefs live in `docs/plans/` (gitignored, private). This document is the public-safe style bible.

Reference class: INVERSA (inversa.com) full-bleed aerial and satellite earth photography, treated as the surface rather than decoration. Naturalistic colour carries the only chromatic weight; overlaid UI stays monochrome plus one lead element accent.

## Two image families

### Family A: Natural-entity photography (full-bleed)

The atmospheric backbone. Rivers, watersheds, coastlines, mountains, terrain, forests, and atmospheric phenomena (jet streams, cloud systems), shot or rendered as aerial and satellite earth imagery. Edge-to-edge, no border, no radius, no overlay chrome.

For the public demo site, AI-generated plates that match this seed are acceptable stand-ins until commissioned photography arrives.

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

### Family B: Entity form-factor wireframe SVGs (Hear the Elements)

Technical line-art of the natural entity being represented (river contour, ridge, jet stream, canopy, fire regime), not a lifestyle illustration. Neutral iron/ash strokes on obsidian; one element-accent highlight group maps stance-to-policy callouts (monitoring node, agent path, decision record), analogous to INVERSA's Body Cams lime highlights on otherwise monochrome wireframes.

Hand-authored as SVG/React so accent layers toggle with the element tab. Optional steward-with-equipment diagrams may still appear on other surfaces; they are not required for Hear the Elements.

**Style seed (public-safe summary):**

```
Minimal single-weight wireframe SVG of a natural entity form factor on
obsidian (#13140e). Base strokes in iron (#404040) or ash. One element-accent
highlight group for stance-to-policy marks. Flat, no shading, instrument-panel
clarity. Suggests representation and care, not surveillance.
```
## Formats and paths

| Role | Aspect | Path pattern |
|------|--------|--------------|
| Hero plates (full-bleed) | 16:9 | `public/images/entities/hero-{element}.webp` |
| Entity portraits | 4:3 or 1:1 | `public/images/entities/{entity}.webp` |
| Entity wireframes (Hear the Elements) | SVG in code | `src/components/widgets/entities/` |
| Section bands | 21:9 | `public/images/bands/band-{topic}.webp` |
| OG share image | 1200x630 | `public/images/og-default.webp` |
| Business-card QR | square | `public/images/qr/qr-{element}.webp` |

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

Until real assets exist, each image slot may use the `<Placeholder>` component. On the presentable site, Family A heroes, section bands, OG, and QRs are shipped assets; Hear the Elements uses inline wireframe SVGs.
