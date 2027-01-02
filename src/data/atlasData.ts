export interface AtlasDistrictDef {
  slug: string;
  name: string;
  districtTitle: string;
  role: string;
  x: number;
  y: number;
  w: number;
  h: number;
  accent: "orange" | "charcoal" | "teal";
  tag: string;
}

export const ATLAS_DISTRICTS: AtlasDistrictDef[] = [
  {
    slug: "mediguard-ai",
    name: "MediGuard AI",
    districtTitle: "The Verification Laboratory",
    role: "Deterministic drug lookup & CRAG",
    x: 340,
    y: 120,
    w: 220,
    h: 124,
    accent: "orange",
    tag: "LIVE · PUBLIC",
  },
  {
    slug: "admind",
    name: "AdMind",
    districtTitle: "The Automation Factory",
    role: "5-crate Rust backend & job worker",
    x: 68,
    y: 80,
    w: 196,
    h: 108,
    accent: "charcoal",
    tag: "RUST · PRIVATE",
  },
  {
    slug: "voiceops",
    name: "VoiceOPS",
    districtTitle: "The Signal Tower",
    role: "Multi-tenant voice & flow engine",
    x: 642,
    y: 80,
    w: 196,
    h: 108,
    accent: "teal",
    tag: "FASTAPI · PRIVATE",
  },
  {
    slug: "data-harbour",
    name: "Data Harbour",
    districtTitle: "The Data Port",
    role: "Extraction, OCR & dedup pipelines",
    x: 86,
    y: 294,
    w: 196,
    h: 104,
    accent: "teal",
    tag: "PYTHON · PRIVATE",
  },
  {
    slug: "clientforge",
    name: "ClientForge",
    districtTitle: "The Operations Foundry",
    role: "Multi-tenant Django 5.1 & Stripe",
    x: 352,
    y: 312,
    w: 196,
    h: 104,
    accent: "charcoal",
    tag: "SAAS · PRIVATE",
  },
  {
    slug: "omnios",
    name: "OmniOS",
    districtTitle: "The Commerce Hub",
    role: "Social inbox & courier dispatch",
    x: 626,
    y: 294,
    w: 196,
    h: 104,
    accent: "orange",
    tag: "NEXT.JS · PRIVATE",
  },
];

export const SURPRISE_FACTS: { project: string; fact: string }[] = [
  {
    project: "MediGuard AI",
    fact: "Unrecognized drug queries return an explicit Not Found response—the language model is deliberately never called on unverified medicines.",
  },
  {
    project: "AdMind",
    fact: "Instead of mocking missing API credentials, AdMind reports unconfigured external advertising, AI, email, and payment providers explicitly.",
  },
  {
    project: "Primus",
    fact: "Primus models 7 explicit operation outcome states—separating 'acknowledged' from 'independently verified' so silent partial writes never look like success.",
  },
  {
    project: "VoiceOPS",
    fact: "Tenant isolation is enforced twice: in FastAPI membership checks and inside PostgreSQL Row-Level Security via app.current_organization_id.",
  },
  {
    project: "Data Harbour",
    fact: "Static HTML and JSON APIs bypass headless Chromium completely—Playwright is reserved strictly for JavaScript-rendered targets.",
  },
  {
    project: "Bhara Koto",
    fact: "Uses OpenFreeMap vector tiles with MapLibre GL JS to avoid recurring per-load proprietary map API bills.",
  },
  {
    project: "ClientForge",
    fact: "Financial invoice mutations use Decimal arithmetic and row-level concurrency locks to prevent floating-point rounding drift and race conditions.",
  },
];

export const VISITOR_JOURNEYS = [
  {
    id: "explorer",
    label: "Curious Explorer",
    hint: "Turn Vegapunk's Drawers through Stella, Shaka, Lilith & Pythagoras, try Present a Curiosity, and run The Verification Machine.",
    target: "#atlas",
  },
  {
    id: "engineer",
    label: "Software Engineer",
    hint: "Focus on AdMind (Rust workspace), VoiceOPS (PostgreSQL RLS), and engineering decisions.",
    target: "#work",
  },
  {
    id: "collaborator",
    label: "Potential Collaborator",
    hint: "Review shipped products, live demos, verified credentials, and scraper-free contact.",
    target: "#contact",
  },
] as const;
