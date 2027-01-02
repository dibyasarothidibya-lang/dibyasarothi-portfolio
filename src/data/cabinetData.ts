export interface ExhibitDef {
  slug: string;
  numeral: string;
  name: string;
  exhibitTitle: string;
  drawerLabel: string;
  plateCaption: string;
  literaryNote: string;
  bay: "upper" | "lower";
  baySpan: "wide" | "standard";
  accentHex: string;
  imagePath: string;
  fallbackSvg: string;
  screenshotPath?: string;
  screenshotCaption?: string;
  interactiveHint: string;
}

export const CABINET_EXHIBITS: ExhibitDef[] = [
  {
    slug: "mediguard-ai",
    numeral: "I",
    name: "MediGuard AI",
    exhibitTitle: "The Verification Laboratory",
    drawerLabel: "Bay I · Apothecary & Verification",
    plateCaption: "Fig. I — Deterministic drug lookup preceding guarded language synthesis.",
    literaryNote:
      "Wherein every medicine vial is inspected against official registries before a single word of counsel is uttered.",
    bay: "upper",
    baySpan: "wide",
    accentHex: "#B89A5E",
    imagePath: "/images/cabinet/mediguard-lab.jpg",
    fallbackSvg: "/artwork/mediguard.svg",
    screenshotPath: "/images/projects/mediguard-ecosystem.png",
    screenshotCaption: "MediGuard AI ecosystem showcase prepared for CloudCamp 2026.",
    interactiveHint: "Test the 2-step QR & DGDA verification gate",
  },
  {
    slug: "admind",
    numeral: "II",
    name: "AdMind",
    exhibitTitle: "The Automation Works",
    drawerLabel: "Bay II · Five-Crate Rust Works",
    plateCaption: "Fig. II — Isolated Cargo crates with explicit provider-readiness gauges.",
    literaryNote:
      "An orderly workshop of interlocking Rust crates where unconfigured instruments confess their state plainly.",
    bay: "upper",
    baySpan: "standard",
    accentHex: "#38342F",
    imagePath: "/images/cabinet/admind-works.jpg",
    fallbackSvg: "/artwork/admind.svg",
    interactiveHint: "Inspect each crate & provider-state gauge",
  },
  {
    slug: "voiceops",
    numeral: "III",
    name: "VoiceOPS",
    exhibitTitle: "The Department of Signals",
    drawerLabel: "Bay III · Acoustic Relay Tower",
    plateCaption: "Fig. III — Tenant-isolated voice signals passing through pluggable relays.",
    literaryNote:
      "A relay hall for spoken enquiries, wherein every workspace speaks behind its own sealed database partition.",
    bay: "upper",
    baySpan: "standard",
    accentHex: "#287A58",
    imagePath: "/images/cabinet/voiceops-signals.jpg",
    fallbackSvg: "/artwork/voiceops.svg",
    interactiveHint: "Switch telephony relay & inspect RLS isolation",
  },
  {
    slug: "data-harbour",
    numeral: "IV",
    name: "Data Harbour",
    exhibitTitle: "The Bureau of Data & Records",
    drawerLabel: "Bay IV · Extraction & Archives",
    plateCaption: "Fig. IV — Tiered document sorting, OCR extraction, and cycle guards.",
    literaryNote:
      "An archival quay where unruly pages and feeds are sorted, stripped of duplicates, and filed cleanly.",
    bay: "lower",
    baySpan: "standard",
    accentHex: "#287A58",
    imagePath: "/images/cabinet/data-harbour-port.jpg",
    fallbackSvg: "/artwork/data-harbour.svg",
    interactiveHint: "Choose an extraction adapter & view guards",
  },
  {
    slug: "clientforge",
    numeral: "V",
    name: "ClientForge",
    exhibitTitle: "The Operations Foundry",
    drawerLabel: "Bay V · Ledger & Foundry",
    plateCaption: "Fig. V — Multi-tenant Django 5.1 monolith with Decimal ledger precision.",
    literaryNote:
      "A disciplined ledger room built upon PostgreSQL 17, where no fraction of a penny is left to floating chance.",
    bay: "lower",
    baySpan: "standard",
    accentHex: "#38342F",
    imagePath: "/images/cabinet/clientforge-foundry.jpg",
    fallbackSvg: "/artwork/clientforge.svg",
    screenshotPath: "/images/projects/clientforge-logo.jpg",
    screenshotCaption: "ClientForge brand mark from the dual-repository workspace.",
    interactiveHint: "Compare Decimal vs float invoice arithmetic",
  },
  {
    slug: "omnios",
    numeral: "VI",
    name: "OmniOS",
    exhibitTitle: "The Commercial Exchange",
    drawerLabel: "Bay VI · Dispatch Exchange",
    plateCaption: "Fig. VI — Social inquiries and marketplace orders converging for dispatch.",
    literaryNote:
      "A brisk exchange desk where scattered correspondence and courier parcels are reconciled into a single register.",
    bay: "lower",
    baySpan: "wide",
    accentHex: "#B89A5E",
    imagePath: "/images/cabinet/omnios-exchange.jpg",
    fallbackSvg: "/artwork/omnios.svg",
    interactiveHint: "Step an order from inbox to courier dispatch",
  },
];

export const CABINET_CURIOSITIES: { project: string; note: string; plate: string }[] = [
  {
    project: "MediGuard AI",
    plate: "Drawer Note 01",
    note: "Unrecognized drug queries return an explicit Not Found response—the language model is deliberately never called on unverified medicines.",
  },
  {
    project: "AdMind",
    plate: "Drawer Note 02",
    note: "Instead of mocking missing API credentials, AdMind reports unconfigured external advertising, AI, email, and payment providers explicitly.",
  },
  {
    project: "Primus",
    plate: "Drawer Note 03",
    note: "Primus models 7 explicit operation outcome states—separating 'acknowledged' from 'independently verified' so silent partial writes never look like success.",
  },
  {
    project: "VoiceOPS",
    plate: "Drawer Note 04",
    note: "Tenant isolation is enforced twice: in FastAPI membership checks and inside PostgreSQL Row-Level Security via app.current_organization_id.",
  },
  {
    project: "Data Harbour",
    plate: "Drawer Note 05",
    note: "Static HTML and JSON APIs bypass headless Chromium completely—Playwright is reserved strictly for JavaScript-rendered targets.",
  },
  {
    project: "Bhara Koto",
    plate: "Drawer Note 06",
    note: "Uses OpenFreeMap vector tiles with MapLibre GL JS to avoid recurring per-load proprietary map API bills.",
  },
  {
    project: "ClientForge",
    plate: "Drawer Note 07",
    note: "Financial invoice mutations use Decimal arithmetic and row-level concurrency locks to prevent floating-point rounding drift and race conditions.",
  },
];
