import type { ForesightScopeData } from "@fw-vision/widgets";

/**
 * EverPresence Advocates: the Indigenous data-sovereignty adoption trajectory,
 * rendered through the FW.VISION ForesightScope. This is the visual for "The
 * Future" page: a preferred trajectory that reaches collaborative,
 * cross-community stewardship over roughly 35 years, staged from a low-risk
 * compute foundation through bounded pilots and knowledge aggregation.
 *
 * The off-ramp trajectory is the failure line. It captures the four-to-two
 * (4x2) framing: for each preferred advancement, a plausible failure derails
 * the storyline out of the preferred cone into the lower half. One
 * representative off-ramp is plotted per horizon; the full four-per-stage
 * failure conditions are detailed in the page copy.
 *
 * Self-contained. History converges at the present (2026); the future cone
 * expands right. Scenarios sit on horizon rings by likelihood band.
 * Horizons of Concern: H1 (3-10yr), H1.5/H2 (10-25yr), H2/H2.5 (25-35yr).
 *
 * Source: the EverPresence Indigenous Data-Sovereignty Adoption Trajectory
 * storyline (Erin Trochim's four-to-two adaptation of the Foresight Scope
 * off-ramp grammar). The `trajectories` field carries named preferred and
 * off-ramp polylines. Typed as a superset so the module compiles whether or
 * not the installed .d.ts already declares the field.
 */

type ForesightTrajectory = {
  id: string;
  label: string;
  scenarioSequence: string[];
  kind: "preferred" | "offramp";
};

type ForesightScopeDataWithTrajectories = ForesightScopeData & {
  trajectories?: ForesightTrajectory[];
};

const BAND_LABELS = ["Probable", "Plausible", "Possible", "Preposterous"];

export const sovereigntyForesightData: ForesightScopeDataWithTrajectories = {
  title: "The trajectory toward Indigenous data sovereignty",
  description:
    "A staged adoption path for communities seating places and phenomena as first-class citizens: from a sovereign compute foundation, through bounded pilots and knowledge aggregation, to trustless cross-community stewardship. Each stage carries four plausible failures that derail it.",
  presentDate: "2026-07-01",
  timeRange: { start: "1998-01-01", end: "2061-12-31" },
  coneLabels: {
    growth: "Sovereignty / Stewardship",
    crisis: "Dependency / Extraction",
  },
  mainThread: [
    { id: "mt-ocap-1998", date: "1998-01-01", label: "OCAP principles established (First Nations data governance)", type: "milestone" },
    { id: "mt-fnha-2013", date: "2013-01-01", label: "First Nations Health Authority: first province-wide Indigenous data jurisdiction", type: "inflection" },
    { id: "mt-care-2019", date: "2019-01-01", label: "CARE principles for Indigenous data governance", type: "milestone" },
    { id: "mt-c15-2021", date: "2021-06-01", label: "Bill C-15 requires FPIC alignment (UNDRIP)", type: "decision" },
    { id: "mt-now", date: "2026-07-01", label: "Present", type: "milestone" },
  ],
  presentCrossSection: {
    drivers: [
      { id: "pd-sovereignty", label: "Data sovereignty as governance right (OCAP, CARE)", category: "political", position: "top" },
      { id: "pd-connectivity", label: "29% of First Nations communities lack high-speed access", category: "technological", position: "bottom" },
      { id: "pd-funding", label: "Infrastructure funding gaps and external-cloud dependency", category: "economic", position: "left" },
      { id: "pd-trust", label: "Consent, trust, and the extractive-data-mining memory", category: "social", position: "right" },
    ],
  },
  horizons: [
    { id: "H1", date: "2034-01-01", label: "H1 (3-8yr)", bands: 4, bandLabels: BAND_LABELS },
    { id: "H2", date: "2044-01-01", label: "H1.5-H2 (8-18yr)", bands: 4, bandLabels: BAND_LABELS },
    { id: "H3", date: "2054-01-01", label: "H2-H2.5 (18-35yr)", bands: 4, bandLabels: BAND_LABELS },
  ],
  scenarios: [
    // --- H1: Compute-for-Representation (preferred) + its off-ramp ---
    {
      id: "sc-compute",
      label: "Compute-for-representation",
      description:
        "Communities operate sovereign, energy-resilient compute (edge nodes, modular data centres, LoRa mesh) on their own territory. A place can be represented because the compute to host its agent exists locally, under data-sovereign terms.",
      horizonId: "H1",
      bandIndex: 1,
      angle: -16,
    },
    {
      id: "sc-dependency",
      label: "Foreign compute dependency",
      description:
        "Funding or capacity gaps push communities onto external cloud providers. External compute means external control: terms-of-service changes and jurisdiction conflicts can revoke access, recreating extraction patterns. (One of four Node 1 off-ramps; see the page.)",
      horizonId: "H1",
      bandIndex: 2,
      angle: 28,
    },
    // --- H2: Bounded experimentation + knowledge aggregation (preferred) + off-ramp ---
    {
      id: "sc-pilots",
      label: "Bounded experimentation and knowledge aggregation",
      description:
        "Stewarded presence agents pilot the representation of specific watersheds, corridors, and sacred sites under FPIC-gated protocols. Knowledge-context aggregation follows: traditional ecological knowledge, scientific monitoring, and cultural protocols compose while retaining their integrity.",
      horizonId: "H2",
      bandIndex: 1,
      angle: -12,
    },
    {
      id: "sc-extraction",
      label: "Extractive-data-mining perception",
      description:
        "Without genuine co-design and community benefit, pilots read as another form of extractive data mining. Communities withdraw, and representation gains a neocolonial reputation. (One of four Node 2 and Node 3 off-ramps; see the page.)",
      horizonId: "H2",
      bandIndex: 3,
      angle: 32,
    },
    // --- H3: Collaborative composition (preferred) + off-ramp ---
    {
      id: "sc-collaborative",
      label: "Collaborative composition",
      description:
        "Trustless cross-community collaboration enables decentralised stewardship coordination and environmental-credit markets tied to outcomes. Communities with conflict histories cooperate through system rules rather than direct trust, coordinating at watershed and corridor scale.",
      horizonId: "H3",
      bandIndex: 2,
      angle: -8,
    },
    {
      id: "sc-financialisation",
      label: "Market manipulation and crypto contagion",
      description:
        "Stewardship-credit markets are captured by external actors or tarred by cryptocurrency association. Financialisation overtakes ecological purpose, and communities opt out. (One of four Node 4 off-ramps; see the page.)",
      horizonId: "H3",
      bandIndex: 3,
      angle: 38,
    },
  ],
  trajectories: [
    {
      id: "preferred",
      label: "Preferred trajectory",
      scenarioSequence: ["sc-compute", "sc-pilots", "sc-collaborative"],
      kind: "preferred",
    },
    {
      id: "offramp",
      label: "Off-ramp / failure line",
      scenarioSequence: ["sc-dependency", "sc-extraction", "sc-financialisation"],
      kind: "offramp",
    },
  ],
};
