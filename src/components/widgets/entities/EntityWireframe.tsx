import type { Element } from "./types";

const ACCENT: Record<Element, string> = {
  life: "var(--color-life)",
  water: "var(--color-water)",
  air: "var(--color-air)",
  land: "var(--color-land)",
  fire: "var(--color-fire)",
};

type Props = {
  element: Element;
  reduced?: boolean;
};

/**
 * Dense entity wireframe: high-detail plate (base) + accent-coloured
 * mask overlay for stance-to-policy callouts. Contour modules live beside
 * this file (Wire*.tsx) as extracted path sources for future refinement.
 */
export function EntityWireframe({ element, reduced = false }: Props) {
  const accent = ACCENT[element];
  const baseSrc = `/images/wireframes/wire-${element}.webp`;
  const accentSrc = `/images/wireframes/wire-${element}-accent.png`;

  return (
    <div
      className="ep-wire"
      style={{
        ["--wire-accent" as string]: accent,
        transition: reduced ? "none" : "opacity 220ms ease",
      }}
    >
      <img
        className="ep-wire__base"
        src={baseSrc}
        alt=""
        width={1400}
        height={933}
        decoding="async"
        draggable={false}
      />
      <div
        className="ep-wire__accent"
        style={{
          WebkitMaskImage: `url(${accentSrc})`,
          maskImage: `url(${accentSrc})`,
          background: accent,
        }}
        aria-hidden="true"
      />
      <style>{`
        .ep-wire {
          position: relative;
          width: 100%;
          min-height: min(68vh, 680px);
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }
        .ep-wire__base {
          display: block;
          width: 100%;
          height: auto;
          max-height: min(68vh, 680px);
          object-fit: contain;
          user-select: none;
          pointer-events: none;
        }
        .ep-wire__accent {
          position: absolute;
          inset: 0;
          pointer-events: none;
          -webkit-mask-repeat: no-repeat;
          mask-repeat: no-repeat;
          -webkit-mask-position: center;
          mask-position: center;
          -webkit-mask-size: contain;
          mask-size: contain;
          opacity: 0.95;
          mix-blend-mode: screen;
        }
      `}</style>
    </div>
  );
}
