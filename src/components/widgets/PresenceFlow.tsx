import { useEffect, useRef, useState } from "react";

/**
 * PresenceFlow - animated SVG mechanism: entity to steward to stewarded agent 
 * (oracle) to Presence Assembly pipeline to policy record.
 */

type Element = "life" | "water" | "air" | "land" | "fire";

export default function PresenceFlow({ element = "life" }: { element?: Element }) {
  const pathRef = useRef<SVGPathElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const [reducedMotion, setReducedMotion] = useState(true);

  useEffect(() => {
    setReducedMotion(
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }, []);

  const pulseColor = (() => {
    switch (element) {
      case "water":
        return "var(--color-water)";
      case "land":
        return "var(--color-land)";
      case "air":
        return "var(--color-air)";
      case "fire":
        return "var(--color-fire)";
      default:
        return "var(--color-life)";
    }
  })();

  useEffect(() => {
    if (reducedMotion || !pathRef.current || !svgRef.current) return;

    const path = pathRef.current;
    const svg = svgRef.current;
    const len = path.getTotalLength();

    let offset = 0;
    let start: number | null = null;

    const animate = (time: number) => {
      if (start === null) start = time;
      const elapsed = time - start;
      offset = (elapsed / 3000) * len * -1.6; // negative to run rightward
      const inv = window.getComputedStyle(svg, null).getPropertyValue("direction") === "rtl" ? -1 : 1;
      path.style.strokeDashoffset = `${inv * offset}px`;
      start < time + 3000 ? requestAnimationFrame(animate) : (start = null);
    };

    path.style.stroke = pulseColor;
    path.style.strokeDasharray = `${len}px`;
    path.style.strokeDashoffset = `${len}px`;
    requestAnimationFrame(animate);

    return () => {
      if (start) cancelAnimationFrame(start);
    };
  }, [element, reducedMotion, pulseColor]);

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 840 200"
      className="w-full h-auto"
      role="img"
      aria-label="Presence Flow: Natural entity to steward to stewarded agent to Presence Assembly to policy record"
    >
      <style>{`
        @media (prefers-reduced-motion: reduce) {
          .presence-flow-anchor {
            animation: none !important;
          }
        }
      `}</style>

      <path
        ref={pathRef}
        d="M70 100 Q 210 80 340 100 T 630 100"
        fill="none"
        stroke={reducedMotion ? "var(--color-iron)" : "var(--color-iron, #404040)"}
        strokeWidth={1.2}
        strokeLinecap="round"
      />

      <path
        d="M70 100 Q 210 100 340 100 Q 490 100 630 100"
        fill="none"
        stroke={reducedMotion ? "var(--color-iron)" : "var(--color-iron, #404040)"}
        strokeWidth={1.2}
        strokeOpacity={0.3}
      />

      <path
        d="M70 100 Q 210 100 340 100 Q 490 100 630 100"
        fill="none"
        stroke={pulseColor}
        strokeWidth={1.4}
        strokeLinecap="round"
        strokeDasharray="12 8"
        className={reducedMotion ? "opacity-0" : "presence-flow-anchor"}
      />

      <circle
        cx="70"
        cy="100"
        r="48"
        fill="var(--color-obsidian)"
        stroke={reducedMotion ? "var(--color-iron)" : "var(--color-life)"}
        strokeWidth={1.6}
      />
      <text
        x="70"
        y="86"
        textAnchor="middle"
        fontFamily="var(--font-mono)"
        fontSize="10"
        fill="var(--color-vellum)"
      >
        ENTITY
      </text>
      <text
        x="70"
        y="108"
        textAnchor="middle"
        fontFamily="var(--font-mono)"
        fontSize="8"
        fill="var(--color-ash)"
      >
        A place, force, or phenomenon
      </text>

      <circle
        cx="210"
        cy="100"
        r="48"
        fill="var(--color-obsidian)"
        stroke={reducedMotion ? "var(--color-iron)" : "var(--color-life)"}
        strokeWidth={1.6}
      />
      <text
        x="210"
        y="86"
        textAnchor="middle"
        fontFamily="var(--font-mono)"
        fontSize="10"
        fill="var(--color-vellum)"
      >
        STEWARD
      </text>
      <text
        x="210"
        y="108"
        textAnchor="middle"
        fontFamily="var(--font-mono)"
        fontSize="8"
        fill="var(--color-ash)"
      >
        A legally liable representative
      </text>

      <circle
        cx="350"
        cy="100"
        r="48"
        fill="var(--color-obsidian)"
        stroke={reducedMotion ? "var(--color-iron)" : "var(--color-life)"}
        strokeWidth={1.6}
      />
      <text
        x="350"
        y="86"
        textAnchor="middle"
        fontFamily="var(--font-mono)"
        fontSize="10"
        fill="var(--color-vellum)"
      >
        STEWARDED AGENT
      </text>
      <text
        x="350"
        y="108"
        textAnchor="middle"
        fontFamily="var(--font-mono)"
        fontSize="8"
        fill="var(--color-ash)"
      >
        Continuously queryable oracle
      </text>

      <circle
        cx="490"
        cy="100"
        r="48"
        fill="var(--color-obsidian)"
        stroke={reducedMotion ? "var(--color-iron)" : "var(--color-life)"}
        strokeWidth={1.6}
      />
      <text
        x="490"
        y="86"
        textAnchor="middle"
        fontFamily="var(--font-mono)"
        fontSize="10"
        fill="var(--color-vellum)"
      >
        PRESENCE ASSEMBLY
      </text>
      <text
        x="490"
        y="108"
        textAnchor="middle"
        fontFamily="var(--font-mono)"
        fontSize="8"
        fill="var(--color-ash)"
      >
        Transparency & audit pipeline
      </text>

      <circle
        cx="630"
        cy="100"
        r="48"
        fill="var(--color-obsidian)"
        stroke={reducedMotion ? "var(--color-iron)" : "var(--color-life)"}
        strokeWidth={1.6}
      />
      <text
        x="630"
        y="86"
        textAnchor="middle"
        fontFamily="var(--font-mono)"
        fontSize="10"
        fill="var(--color-vellum)"
      >
        POLICY RECORD
      </text>
      <text
        x="630"
        y="108"
        textAnchor="middle"
        fontFamily="var(--font-mono)"
        fontSize="8"
        fill="var(--color-ash)"
      >
        Auditable consultation map
      </text>
    </svg>
  );
}
