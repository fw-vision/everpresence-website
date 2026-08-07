import { useEffect, useState } from "react";

/**
 * PresenceFlow - stance-to-policy pipeline.
 * HTML/CSS steps with labels outside markers (no text-in-circle overflow).
 */

type Element = "life" | "water" | "air" | "land" | "fire";

const STEPS = [
  {
    title: "ENTITY",
    lede: "A place, force, or phenomenon",
  },
  {
    title: "STEWARD",
    lede: "A legally liable representative",
  },
  {
    title: "STEWARDED AGENT",
    lede: "Continuously queryable oracle",
  },
  {
    title: "PRESENCE ASSEMBLY",
    lede: "Transparency and audit pipeline",
  },
  {
    title: "POLICY RECORD",
    lede: "Auditable consultation map",
  },
] as const;

const ACCENT: Record<Element, string> = {
  life: "var(--color-life)",
  water: "var(--color-water)",
  air: "var(--color-air)",
  land: "var(--color-land)",
  fire: "var(--color-fire)",
};

export default function PresenceFlow({
  element = "life",
}: {
  element?: Element;
}) {
  const [reduced, setReduced] = useState(false);
  const accent = ACCENT[element];

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  return (
    <div className="ep-flow" style={{ ["--flow-accent" as string]: accent }}>
      <div className="ep-flow__track" aria-hidden="true">
        <div className="ep-flow__line">
          <div
            className={
              reduced ? "ep-flow__pulse ep-flow__pulse--static" : "ep-flow__pulse"
            }
          />
        </div>
      </div>

      <ol className="ep-flow__steps">
        {STEPS.map((step) => (
          <li key={step.title} className="ep-flow__step">
            <span className="ep-flow__marker" />
            <div className="ep-flow__copy">
              <p className="ep-flow__title">{step.title}</p>
              <p className="ep-flow__lede">{step.lede}</p>
            </div>
          </li>
        ))}
      </ol>

      <style>{`
        .ep-flow {
          position: relative;
          width: 100%;
          padding-block: 0.5rem 0.25rem;
        }
        .ep-flow__track {
          display: none;
        }
        .ep-flow__steps {
          list-style: none;
          margin: 0;
          padding: 0;
          display: grid;
          gap: 1.5rem;
        }
        .ep-flow__step {
          display: grid;
          grid-template-columns: 1.25rem 1fr;
          gap: 0.85rem;
          align-items: start;
          position: relative;
        }
        .ep-flow__step:not(:last-child)::before {
          content: "";
          position: absolute;
          left: 0.55rem;
          top: 1.35rem;
          bottom: -1.5rem;
          width: 1px;
          background: linear-gradient(
            to bottom,
            var(--flow-accent),
            var(--color-iron)
          );
          opacity: 0.55;
        }
        .ep-flow__marker {
          width: 1.15rem;
          height: 1.15rem;
          margin-top: 0.15rem;
          border-radius: 50%;
          border: 1.5px solid var(--flow-accent);
          background: var(--color-obsidian);
          box-shadow: 0 0 0 3px var(--color-obsidian);
          z-index: 1;
        }
        .ep-flow__copy {
          min-width: 0;
        }
        .ep-flow__title {
          margin: 0;
          font-family: var(--font-mono);
          font-size: 0.8125rem;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          color: var(--color-vellum);
          line-height: 1.3;
        }
        .ep-flow__lede {
          margin: 0.35rem 0 0;
          font-family: var(--font-mono);
          font-size: 0.75rem;
          line-height: 1.45;
          letter-spacing: 0.01em;
          color: var(--color-ash);
          white-space: normal;
          max-width: 28ch;
        }

        @media (min-width: 900px) {
          .ep-flow {
            padding-top: 1.75rem;
          }
          .ep-flow__track {
            display: block;
            position: absolute;
            left: 0;
            right: 0;
            top: 2.15rem;
            height: 2px;
            pointer-events: none;
          }
          .ep-flow__line {
            position: relative;
            height: 1px;
            margin-inline: 6%;
            background: var(--color-iron);
            overflow: hidden;
          }
          .ep-flow__pulse {
            position: absolute;
            inset: 0 auto 0 0;
            width: 28%;
            background: linear-gradient(
              90deg,
              transparent,
              var(--flow-accent),
              transparent
            );
            animation: ep-flow-pulse 2.8s linear infinite;
          }
          .ep-flow__pulse--static {
            animation: none;
            width: 100%;
            opacity: 0.35;
            background: var(--flow-accent);
          }
          @keyframes ep-flow-pulse {
            from { transform: translateX(-30%); }
            to { transform: translateX(380%); }
          }
          .ep-flow__steps {
            grid-template-columns: repeat(5, minmax(0, 1fr));
            gap: 1rem;
            align-items: start;
          }
          .ep-flow__step {
            grid-template-columns: 1fr;
            justify-items: start;
            gap: 0.9rem;
            padding-top: 0;
          }
          .ep-flow__step:not(:last-child)::before {
            display: none;
          }
          .ep-flow__marker {
            margin-top: 0;
            margin-left: 0.15rem;
          }
          .ep-flow__lede {
            max-width: 18ch;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .ep-flow__pulse {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}
