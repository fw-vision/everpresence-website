import { useEffect, useState } from "react";
import { EntityWireframe } from "./entities/EntityWireframe";
import type { Element, Entity } from "./entities/types";
import { useElementAudio } from "./useElementAudio";

/**
 * Hear the Elements — INVERSA Body Cams-style full-bleed stage:
 * mono index + lede, large wireframe, floating accent callout panels.
 * Per-element ambient beds with 2s overlapping crossfade.
 */

const ACCENT: Record<Element, string> = {
  life: "var(--color-life)",
  water: "var(--color-water)",
  air: "var(--color-air)",
  land: "var(--color-land)",
  fire: "var(--color-fire)",
};

const ENTITIES: (Entity & {
  index: string;
  accentLabel: string;
  accentDetail: string;
  blurb: string;
})[] = [
  {
    id: "water",
    index: "001",
    tab: "Water",
    name: "The Bow River",
    kind: "River and watershed",
    accentLabel: "FLOW NODE",
    accentDetail: "Monitoring probe on the stance path",
    blurb:
      "A represented stance speaks to flow and season: volume, sediment, cold-reach fish, and diversions weighed watershed-wide.",
    perspective:
      "A represented stance for this river would speak to flow and season: the volume it needs to stay a living system, the sediment it carries, the fish that depend on its cold reaches. It would ask that a diversion or a discharge be weighed against the whole watershed, from the mountains to the sea.",
    representation:
      "A legally liable steward supplies monitoring data and knowledge under protocol. A stewarded agent carries that stance into the process. FPIC governs consent where an Indigenous community stewards the river.",
    trace: [
      "Stance captured from the steward and monitoring data",
      "Clustered alongside human submissions",
      "Carried to the decision record",
      "Visible and auditable against open data",
    ],
  },
  {
    id: "land",
    index: "002",
    tab: "Land",
    name: "A Mountain Ridge",
    kind: "Terrain and geological feature",
    accentLabel: "SURVEY MARK",
    accentDetail: "Sightline on irreversible slope change",
    blurb:
      "A represented stance speaks in the long time of stone: habitat, water-shed slopes, and what a road cut cannot rebuild.",
    perspective:
      "A represented stance for this ridge would speak in the long time of stone: the slopes that shed water to the valleys, the habitat that clings to its aspects, the erosion a road cut would set loose. It would ask that a permit account for what cannot be rebuilt within a human lifetime.",
    representation:
      "A steward with standing for the terrain supplies survey data, slope stability, and cultural significance. The stewarded agent holds the ridge's interests as a continuous presence.",
    trace: [
      "Stance captured from survey and cultural knowledge",
      "Clustered alongside human submissions",
      "Carried to the decision record",
      "Visible and auditable against open data",
    ],
  },
  {
    id: "air",
    index: "003",
    tab: "Air/Wind",
    name: "The Polar Jet Stream",
    kind: "Atmospheric phenomenon",
    accentLabel: "MODEL NODE",
    accentDetail: "Sample point for downwind effects",
    blurb:
      "A represented stance speaks across borders: emissions and land use read against a system that carries effects far downwind.",
    perspective:
      "A represented stance for the jet stream would speak across borders: it belongs to no jurisdiction, yet every jurisdiction shapes and is shaped by it. It would ask that emissions and land-use decisions be read against a system that carries their effects far downwind.",
    representation:
      "A scientific or institutional steward models the airshed. The stewarded agent translates that model into a stance a policy process can weigh, with assumptions open to audit.",
    trace: [
      "Stance derived from atmospheric models",
      "Clustered alongside human submissions",
      "Carried to the decision record",
      "Visible and auditable against open data",
    ],
  },
  {
    id: "life",
    index: "004",
    tab: "Life",
    name: "An Old-Growth Stand",
    kind: "Forest and living system",
    accentLabel: "INVENTORY TAG",
    accentDetail: "Consent-backed knowledge on the stand",
    blurb:
      "A represented stance speaks to succession: centuries of structure, irreplaceable species, carbon and water held in place.",
    perspective:
      "A represented stance for this forest would speak to succession: the centuries it took to reach this state, the species that exist nowhere younger, the carbon and water it holds. It would ask that a harvest plan weigh what regrows in decades against what took generations.",
    representation:
      "A community steward supplies inventory and cultural knowledge. The stewarded agent carries the stand's interests continuously. Consent is foundational and can be withdrawn.",
    trace: [
      "Stance captured from inventory and knowledge holders",
      "Clustered alongside human submissions",
      "Carried to the decision record",
      "Visible and auditable against open data",
    ],
  },
  {
    id: "fire",
    index: "005",
    tab: "Fire",
    name: "The Fire Regime",
    kind: "Disturbance and risk",
    accentLabel: "RISK EDGE",
    accentDetail: "Regime intensity on the disturbance line",
    blurb:
      "A represented stance speaks to the regime a landscape evolved with: intervals, intensities, and deferred danger from suppression.",
    perspective:
      "Fire is a force and a phenomenon rather than a steward-held place, so its representation reads as the disturbance and risk register. A represented stance would speak to the regime a landscape evolved with: the intervals, the intensities, the return of fire that suppression has deferred into greater danger.",
    representation:
      "A fire authority or cultural-burning knowledge holder stewards the regime. The stewarded agent surfaces behaviour and risk so decisions weigh managed disturbance against deferred catastrophe.",
    trace: [
      "Regime modelled from fire history and cultural knowledge",
      "Risk clustered alongside human submissions",
      "Carried to the decision record",
      "Visible and auditable against open data",
    ],
  },
];

export default function EntityVoices() {
  const [active, setActive] = useState<Element>("water");
  const [reduced, setReduced] = useState(false);
  const { level, allOn, cycleLevel, toggleAll } = useElementAudio(active);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  const entity = ENTITIES.find((e) => e.id === active) ?? ENTITIES[0];
  const accent = ACCENT[entity.id];

  const select = (id: Element) => setActive(id);

  const onKey = (e: React.KeyboardEvent, i: number) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      select(ENTITIES[(i + 1) % ENTITIES.length].id);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      select(ENTITIES[(i - 1 + ENTITIES.length) % ENTITIES.length].id);
    }
  };

  return (
    <div className="ep-elements">
      <div className="ep-elements__toolbar">
        <div role="tablist" aria-label="Elements" className="ep-elements__tabs">
          {ENTITIES.map((e, i) => {
            const on = e.id === active;
            return (
              <button
                key={e.id}
                role="tab"
                aria-selected={on}
                tabIndex={on ? 0 : -1}
                onClick={() => select(e.id)}
                onKeyDown={(ev) => onKey(ev, i)}
                className="ep-elements__tab"
                style={{
                  background: on ? ACCENT[e.id] : "transparent",
                  color: on ? "var(--color-obsidian)" : "var(--color-vellum)",
                  borderColor: on ? ACCENT[e.id] : "var(--color-iron)",
                  transition: reduced
                    ? "none"
                    : "background 220ms ease, color 220ms ease, border-color 220ms ease",
                }}
              >
                {e.tab}
              </button>
            );
          })}
        </div>
        <div className="ep-elements__sound-row">
          <button
            type="button"
            className="ep-elements__sound"
            aria-label={`Sound level: ${level}. Click to cycle Ambient, On, Off.`}
            onClick={cycleLevel}
            style={{
              color: level === "off" ? "var(--color-ash)" : "var(--color-life)",
              borderColor:
                level === "off" ? "var(--color-iron)" : "var(--color-life)",
            }}
          >
            SOUND · {level.toUpperCase()}
          </button>
          <button
            type="button"
            className="ep-elements__sound"
            aria-pressed={allOn}
            aria-label={`Beds: ${allOn ? "all elements" : "active element only"}`}
            onClick={toggleAll}
            disabled={level === "off"}
            style={{
              color: allOn ? "var(--color-water)" : "var(--color-ash)",
              borderColor: allOn ? "var(--color-water)" : "var(--color-iron)",
              opacity: level === "off" ? 0.45 : 1,
            }}
          >
            {allOn ? "ALL" : "ONE"}
          </button>
        </div>
      </div>
      <div
        role="tabpanel"
        className="ep-elements__stage"
        aria-label={`${entity.name}: ${entity.kind}`}
      >
        <div className="ep-elements__intro">
          <p className="ep-elements__index" style={{ color: accent }}>
            {entity.index} · {entity.tab.toUpperCase()}
          </p>
          <h3 className="ep-elements__name">{entity.name}</h3>
          <p className="ep-elements__kind">{entity.kind}</p>
          <p className="ep-elements__blurb">{entity.blurb}</p>
          <p className="ep-elements__rep">{entity.representation}</p>
        </div>

        <div className="ep-elements__figure">
          <EntityWireframe element={entity.id} reduced={reduced} />

          <aside
            className="ep-elements__callout ep-elements__callout--feature"
            style={{ borderColor: "var(--color-iron)" }}
          >
            <p className="ep-elements__callout-label" style={{ color: accent }}>
              · {entity.accentLabel}
            </p>
            <p className="ep-elements__callout-body">{entity.accentDetail}</p>
          </aside>

          <aside className="ep-elements__callout ep-elements__callout--trace">
            <p className="ep-elements__callout-label" style={{ color: accent }}>
              · STANCE TO POLICY
            </p>
            <ol className="ep-elements__trace">
              {entity.trace.map((step, i) => (
                <li key={i} style={{ color: accent }}>
                  <span className="ep-elements__trace-num">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="ep-elements__trace-text">{step}</span>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </div>

      <style>{`
        .ep-elements {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }
        .ep-elements__toolbar {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem;
        }
        .ep-elements__tabs {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }
        .ep-elements__sound-row {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          align-items: center;
        }
        .ep-elements__sound {
          font-family: var(--font-mono);
          font-size: 12px;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          padding: 6px 10px;
          border-radius: 3.6px;
          cursor: pointer;
          background: transparent;
          border: 1px solid var(--color-iron);
        }
        .ep-elements__sound:hover:not(:disabled) {
          color: var(--color-life);
          border-color: var(--color-life);
        }
        .ep-elements__sound:disabled {
          cursor: not-allowed;
        }
        .ep-elements__tab {
          font-family: var(--font-mono);
          font-size: 13px;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          padding: 6px 10px;
          border-radius: 3.6px;
          cursor: pointer;
          border: 1px solid var(--color-iron);
        }
        .ep-elements__stage {
          position: relative;
          display: grid;
          gap: 1.5rem;
          min-height: min(78vh, 820px);
          padding: clamp(1rem, 3vw, 1.75rem) 0 0;
        }
        .ep-elements__intro {
          max-width: 36ch;
          z-index: 2;
        }
        .ep-elements__index {
          margin: 0 0 0.75rem;
          font-family: var(--font-mono);
          font-size: 0.875rem;
          letter-spacing: 0.06em;
          text-transform: uppercase;
        }
        .ep-elements__name {
          margin: 0;
          font-family: var(--font-display);
          font-size: clamp(1.75rem, 4vw, 2.5rem);
          line-height: 1.05;
          letter-spacing: -0.03em;
          font-weight: 400;
          color: var(--color-vellum);
        }
        .ep-elements__kind {
          margin: 0.4rem 0 0;
          font-family: var(--font-mono);
          font-size: 12px;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          color: var(--color-ash);
        }
        .ep-elements__blurb {
          margin: 1rem 0 0;
          font-family: var(--font-display);
          font-size: 1.05rem;
          line-height: 1.55;
          letter-spacing: -0.02em;
          color: var(--color-vellum);
        }
        .ep-elements__rep {
          margin: 0.85rem 0 0;
          font-family: var(--font-display);
          font-size: 0.95rem;
          line-height: 1.55;
          letter-spacing: -0.02em;
          color: var(--color-ash);
        }
        .ep-elements__figure {
          position: relative;
          min-width: 0;
        }
        .ep-elements__callout {
          border: 1px solid var(--color-iron);
          background: color-mix(in srgb, var(--color-obsidian) 88%, transparent);
          padding: 0.85rem 1rem;
          border-radius: 0;
          clip-path: polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 0 100%);
        }
        .ep-elements__callout-label {
          margin: 0 0 0.45rem;
          font-family: var(--font-mono);
          font-size: 12px;
          letter-spacing: 0.05em;
          text-transform: uppercase;
        }
        .ep-elements__callout-body {
          margin: 0;
          font-family: var(--font-mono);
          font-size: 12px;
          line-height: 1.45;
          color: var(--color-vellum);
        }
        .ep-elements__callout--feature {
          margin-top: 1rem;
        }
        .ep-elements__callout--trace {
          margin-top: 0.75rem;
        }
        .ep-elements__trace {
          list-style: none;
          margin: 0;
          padding: 0;
          display: grid;
          gap: 0.55rem;
        }
        .ep-elements__trace li {
          display: grid;
          grid-template-columns: 1.6rem 1fr;
          gap: 0.45rem;
          font-family: var(--font-mono);
          font-size: 11px;
          line-height: 1.4;
        }
        .ep-elements__trace-num {
          opacity: 0.85;
        }
        .ep-elements__trace-text {
          color: var(--color-vellum);
        }

        @media (min-width: 960px) {
          .ep-elements__stage {
            grid-template-columns: minmax(220px, 320px) minmax(0, 1fr);
            align-items: stretch;
            gap: 2rem;
          }
          .ep-elements__intro {
            padding-top: 1rem;
          }
          .ep-elements__figure {
            min-height: min(72vh, 720px);
          }
          .ep-elements__callout--feature {
            position: absolute;
            top: 8%;
            left: 4%;
            max-width: 220px;
            margin-top: 0;
            z-index: 2;
          }
          .ep-elements__callout--trace {
            position: absolute;
            right: 2%;
            bottom: 8%;
            max-width: 280px;
            margin-top: 0;
            z-index: 2;
          }
        }
      `}</style>
    </div>
  );
}
