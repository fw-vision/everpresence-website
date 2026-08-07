import { useEffect, useState } from "react";

/**
 * EntityVoices - the interactive centrepiece. A reader selects a natural
 * entity and sees its represented perspective, how it is represented (steward
 * plus stewarded agent), and a stance-to-policy trace. Each entity leads with
 * its element accent, teaching the five-element legend by interaction.
 *
 * Framing note: we never claim to literally speak for nature. Each perspective
 * is what an entity's represented stance could express, operationalising
 * standing that law already recognises.
 */

type Element = "life" | "water" | "air" | "land" | "fire";

interface Entity {
  id: Element;
  tab: string;
  name: string;
  kind: string;
  perspective: string;
  representation: string;
  trace: string[];
}

const ACCENT: Record<Element, string> = {
  life: "var(--color-life)",
  water: "var(--color-water)",
  air: "var(--color-air)",
  land: "var(--color-land)",
  fire: "var(--color-fire)",
};

const ENTITIES: Entity[] = [
  {
    id: "water",
    tab: "Water",
    name: "The Bow River",
    kind: "River and watershed",
    perspective:
      "A represented stance for this river would speak to flow and season: the volume it needs to stay a living system, the sediment it carries, the fish that depend on its cold reaches. It would ask that a diversion or a discharge be weighed against the whole watershed, from the mountains to the sea.",
    representation:
      "A legally liable steward, often a nation or a watershed council, supplies off-process knowledge: monitoring data, traditional ecological knowledge under appropriate protocols, and seasonal patterns. A continuously queryable stewarded agent carries that stance into the process. Where an Indigenous community stewards the river, FPIC governs the tempo of consent.",
    trace: [
      "Stance captured from the steward and monitoring data",
      "Clustered alongside human submissions",
      "Carried to the decision record",
      "Visible and auditable against open data",
    ],
  },
  {
    id: "land",
    tab: "Land",
    name: "A Mountain Ridge",
    kind: "Terrain and geological feature",
    perspective:
      "A represented stance for this ridge would speak in the long time of stone: the slopes that shed water to the valleys, the habitat that clings to its aspects, the erosion a road cut would set loose. It would ask that a permit account for what cannot be rebuilt within a human lifetime.",
    representation:
      "A steward with standing for the terrain supplies survey data, slope stability, and cultural significance. The stewarded agent holds the ridge's interests as a continuous presence, available whenever a decision touches it, rather than only when a campaign can afford to appear.",
    trace: [
      "Stance captured from survey and cultural knowledge",
      "Clustered alongside human submissions",
      "Carried to the decision record",
      "Visible and auditable against open data",
    ],
  },
  {
    id: "air",
    tab: "Air/Wind",
    name: "The Polar Jet Stream",
    kind: "Atmospheric phenomenon",
    perspective:
      "A represented stance for the jet stream would speak across borders: it belongs to no jurisdiction, yet every jurisdiction shapes and is shaped by it. It would ask that emissions and land-use decisions be read against a system that carries their effects far downwind.",
    representation:
      "Representing an omnipresent phenomenon differs from representing a bounded place. A steward here is a scientific or institutional body that models the airshed and its drivers. The stewarded agent translates that model into a stance a policy process can weigh, with the model's assumptions open to audit.",
    trace: [
      "Stance derived from atmospheric models",
      "Clustered alongside human submissions",
      "Carried to the decision record",
      "Visible and auditable against open data",
    ],
  },
  {
    id: "life",
    tab: "Life",
    name: "An Old-Growth Stand",
    kind: "Forest and living system",
    perspective:
      "A represented stance for this forest would speak to succession: the centuries it took to reach this state, the species that exist nowhere younger, the carbon and water it holds. It would ask that a harvest plan weigh what regrows in decades against what took generations.",
    representation:
      "A steward, often a community with a kinship relationship to the land, supplies inventory, species records, and cultural knowledge. The stewarded agent carries the stand's interests continuously. Consent is foundational: the community controls the representation through a steward it chooses, and it can withdraw.",
    trace: [
      "Stance captured from inventory and knowledge holders",
      "Clustered alongside human submissions",
      "Carried to the decision record",
      "Visible and auditable against open data",
    ],
  },
  {
    id: "fire",
    tab: "Fire",
    name: "The Fire Regime",
    kind: "Disturbance and risk",
    perspective:
      "Fire is a force and a phenomenon rather than a steward-held place, so its representation reads as the disturbance and risk register. A represented stance would speak to the regime a landscape evolved with: the intervals, the intensities, the return of fire that suppression has deferred into greater danger.",
    representation:
      "The steward here is a fire authority or a knowledge holder of cultural burning. The stewarded agent surfaces the regime's behaviour and the risk of departing from it, so a decision can weigh managed disturbance against deferred catastrophe. Fire stays the rationed alert in this system, on the interface and in the analysis.",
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

  useEffect(() => {
    setReduced(
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }, []);

  const entity = ENTITIES.find((e) => e.id === active) ?? ENTITIES[0];
  const accent = ACCENT[entity.id];

  const onKey = (e: React.KeyboardEvent, i: number) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      setActive(ENTITIES[(i + 1) % ENTITIES.length].id);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      setActive(ENTITIES[(i - 1 + ENTITIES.length) % ENTITIES.length].id);
    }
  };

  return (
    <div
      style={{
        border: "1px solid var(--color-iron)",
        borderRadius: "3.6px",
        background:
          "color-mix(in srgb, var(--color-vellum) 2%, var(--color-obsidian))",
      }}
    >
      {/* Tabs */}
      <div
        role="tablist"
        aria-label="Represented entities"
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "6px",
          padding: "14px",
          borderBottom: "1px solid var(--color-iron)",
        }}
      >
        {ENTITIES.map((e, i) => {
          const on = e.id === active;
          return (
            <button
              key={e.id}
              role="tab"
              aria-selected={on}
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(e.id)}
              onKeyDown={(ev) => onKey(ev, i)}
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "13px",
                letterSpacing: "0.04em",
                textTransform: "uppercase",
                padding: "6px 10px",
                borderRadius: "3.6px",
                cursor: "pointer",
                background: on ? ACCENT[e.id] : "transparent",
                color: on ? "var(--color-obsidian)" : "var(--color-vellum)",
                border: `1px solid ${on ? ACCENT[e.id] : "var(--color-iron)"}`,
                transition: reduced ? "none" : "background 220ms ease, color 220ms ease, border-color 220ms ease",
              }}
            >
              {e.tab}
            </button>
          );
        })}
      </div>

      {/* Panel */}
      <div
        role="tabpanel"
        style={{
          padding: "clamp(18px, 4vw, 32px)",
          transition: reduced ? "none" : "border-color 220ms ease",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            gap: "10px",
            flexWrap: "wrap",
          }}
        >
          <span
            aria-hidden="true"
            style={{
              width: "12px",
              height: "12px",
              borderRadius: "3.6px",
              background: accent,
              display: "inline-block",
            }}
          />
          <h3
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1.6rem, 4vw, 2.2rem)",
              lineHeight: 1.06,
              letterSpacing: "-0.03em",
              fontWeight: 400,
              margin: 0,
              color: "var(--color-vellum)",
            }}
          >
            {entity.name}
          </h3>
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "13px",
              letterSpacing: "0.04em",
              textTransform: "uppercase",
              color: "var(--color-ash)",
            }}
          >
            {entity.kind}
          </span>
        </div>

        <div
          style={{
            display: "grid",
            gap: "clamp(20px, 4vw, 40px)",
            gridTemplateColumns: "1fr",
            marginTop: "22px",
          }}
        >
          <Block label="ITS PERSPECTIVE" accent={accent} body={entity.perspective} />
          <Block
            label="HOW IT IS REPRESENTED"
            accent={accent}
            body={entity.representation}
          />

          <div>
            <p
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "13px",
                letterSpacing: "0.04em",
                color: accent,
                margin: "0 0 12px",
              }}
            >
              STANCE TO POLICY
            </p>
            <ol
              style={{
                listStyle: "none",
                margin: 0,
                padding: 0,
                display: "flex",
                flexWrap: "wrap",
                gap: "8px",
                alignItems: "center",
              }}
            >
              {entity.trace.map((step, i) => (
                <li
                  key={i}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "12px",
                      color: "var(--color-vellum)",
                      border: "1px solid var(--color-iron)",
                      borderLeft: `2px solid ${accent}`,
                      borderRadius: "3.6px",
                      padding: "6px 9px",
                    }}
                  >
                    {step}
                  </span>
                  {i < entity.trace.length - 1 && (
                    <span aria-hidden="true" style={{ color: accent }}>
                      &rarr;
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}

function Block({
  label,
  accent,
  body,
}: {
  label: string;
  accent: string;
  body: string;
}) {
  return (
    <div>
      <p
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "13px",
          letterSpacing: "0.04em",
          color: accent,
          margin: "0 0 10px",
        }}
      >
        {label}
      </p>
      <p
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "1.05rem",
          lineHeight: 1.6,
          letterSpacing: "-0.02em",
          color: "var(--color-vellum)",
          margin: 0,
          maxWidth: "62ch",
        }}
      >
        {body}
      </p>
    </div>
  );
}
