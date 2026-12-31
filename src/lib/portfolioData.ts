export type ProjectCategory =
  | "Featured Systems"
  | "Backend & Infrastructure"
  | "AI & Applied Research"
  | "Tools & Experiments";

export type ProjectStatus =
  | "Shipped"
  | "Functional"
  | "Active Development"
  | "Architecture Concept";

export interface ArchitectureBlock {
  caption: string;
  diagramKey:
    | "mediguard"
    | "admind"
    | "data-harbour"
    | "voiceops"
    | "clientforge"
    | "omnios"
    | "primus"
    | "bhara-koto";
  explanation: string;
}

export interface CaseStudyContent {
  overview: string[];
  problem: string[];
  architecture: ArchitectureBlock;
  decisions: {
    decision: string;
    alternatives: string;
    rationale: string;
  }[];
  implementation: {
    area: string;
    details: string[];
  }[];
  challenges: {
    challenge: string;
    resolution: string;
  }[];
  tradeoffs: string[];
  statusNote: string;
  futureDirection: string[];
}

export interface WorkItem {
  slug: string;
  name: string;
  shortDescription: string;
  category: ProjectCategory;
  status: ProjectStatus;
  visibility: "Public" | "Private";
  year: string;
  technologies: string[];
  artwork?: string;
  featuredOnHome: boolean;
  homeOrder?: number;
  hasCaseStudy: boolean;
  liveUrl?: string;
  repoUrl?: string;
  caseStudy?: CaseStudyContent;
}

export const SITE_PROFILE = {
  name: "Dibya Sarothi",
  shortName: "Dibya",
  location: "Dhaka, Bangladesh",
  portrait: "/images/dibya-portrait.jpg",
  roleLine: "Software Developer · Backend Engineering · Full-Stack Systems · Applied AI",
  heroHeadline: "Building reliable backend systems and practical software.",
  heroSummary:
    "I design and implement multi-tenant web backends, data pipelines, Rust and Python services, and evidence-grounded AI tools. My work spans public open-source projects and substantial private engineering systems.",
  email: "dibyasarothidibya@gmail.com",
  whatsapp: "01704909232",
  whatsappUrl: "https://wa.me/8801704909232",
  website: "https://dibyasarothi.is-a.dev",
  github: "https://github.com/dibyasarothidibya-lang",
  linkedin: "https://linkedin.com/in/dibyasarothidibya",
  x: "https://x.com/Dibyasarothi",
};

export const WORK_ITEMS: WorkItem[] = [
  {
    slug: "mediguard-ai",
    name: "MediGuard AI",
    shortDescription:
      "Post-visit healthcare infrastructure built on Django, Next.js, PostgreSQL + pgvector, and Azure—verifying nearly 50,000 official DGDA and live openFDA drug records through 5 custom FastMCP servers, Corrective RAG, and a 2-step phone-bound QR anti-counterfeit flow. Drew $350K in expressed university grant interest at CloudCamp 2026.",
    category: "Featured Systems",
    status: "Shipped",
    visibility: "Public",
    year: "2026",
    technologies: ["Django REST", "PostgreSQL + pgvector", "Next.js", "FastMCP", "Azure"],
    artwork: "/artwork/mediguard.svg",
    featuredOnHome: true,
    homeOrder: 1,
    hasCaseStudy: true,
    liveUrl: "https://mediguard.us.ci/",
    repoUrl: "https://github.com/dibyasarothidibya-lang/Mediguard-AI",
    caseStudy: {
      overview: [
        "MediGuard AI is production post-visit healthcare infrastructure connecting patients, doctors, and hospitals—not a prompt wrapper. Live today on web and mobile (and architected to run as a voice-enabled hospital kiosk), it turns paper prescriptions, lab reports, and medicine packaging into an active, verified care loop.",
        "Pitched live at The International AI Builders Congress 2026 (CloudCamp Bangladesh & Daffodil International University, Table 1-M-02-07), where two DIU professors expressed interest from potential university grant budgets totaling $350,000 USD ($150K anti-counterfeit grant discussion + $200K university grant budget discussion)."
      ],
      problem: [
        "In Dhaka, patients wait hours for a five-minute consultation and leave with prescriptions and lab slips they barely understand. At home, families guess—swapping old medicines, misreading lab reports, or buying counterfeit drugs locally—while hospitals lose pharmacy, lab, and follow-up retention every single day.",
        "General-purpose LLMs hallucinate medical claims. MediGuard AI enforces a strict engineering mandate: verify nearly 50,000 official DGDA records and live openFDA data in PostgreSQL before the AI ever speaks."
      ],
      architecture: {
        caption: "Deterministic backend verification (DGDA + openFDA + pgvector) + 5 FastMCP servers + Corrective RAG.",
        diagramKey: "mediguard",
        explanation:
          "Client requests enter Next.js (with browser-based QR/DataMatrix decoding) and authenticate via Firebase. The Django REST backend on Azure resolves the 2-step phone-bound QR scan and queries nearly 50,000 official DGDA and live openFDA records in PostgreSQL + pgvector. Five custom FastMCP servers, Corrective RAG, and tiered Gemini models generate constrained, clinical-guardrail-enforced explanations."
      },
      decisions: [
        {
          decision: "2-step phone-number-bound QR anti-counterfeit flow",
          alternatives: "Static unauthenticated QR lookups",
          rationale:
            "Each package QR binds the buyer's phone number to the specific batch and serial number before revealing verification data, immediately flagging forged, duplicated, or reused serial scans as suspected counterfeits."
        },
        {
          decision: "PostgreSQL + pgvector with ~50,000 DGDA & live openFDA records",
          alternatives: "Vector-only retrieval or bare LLM prompts",
          rationale:
            "Combines exact relational integrity across generics, brands, and manufacturers with semantic search while guaranteeing zero invented drug records."
        },
        {
          decision: "Five custom FastMCP servers + Corrective RAG + tiered Gemini models",
          alternatives: "Single monolithic prompt call",
          rationale:
            "Separates verification tools cleanly, reduces hallucination risk, and balances inference latency and cost across clinical queries."
        }
      ],
      implementation: [
        {
          area: "Post-Visit Care & Anti-Counterfeit Engine",
          details: [
            "Django + Next.js production stack deployed on Azure with PostgreSQL + pgvector.",
            "2-step, phone-number-bound QR verification flagging forged or reused batch/serial scans.",
            "Doctor-signed QR prescription scanning, lab report uploads, emergency ambulance access, and nearby specialist discovery."
          ]
        },
        {
          area: "Business Model Pitched at CloudCamp 2026",
          details: [
            "Hospital kiosk & post-visit subscriptions designed to improve patient retention, follow-ups, and in-house lab/pharmacy conversion.",
            "Anti-counterfeit APIs for pharma companies and insurers, plus NRB family subscriptions for diaspora care tracking.",
            "Clearly labeled, contextual ads using zero sensitive medical data for targeting, plus opt-in partner referrals."
          ]
        }
      ],
      challenges: [
        {
          challenge: "Stopping counterfeit packaging from simply copying a valid QR code.",
          resolution:
            "Designed the 2-step phone-bound QR verification binding buyer phone number to batch and serial numbers before displaying data—flagging duplicate or reused scans as fake."
        },
        {
          challenge: "Preventing LLM hallucinations on high-stakes medication questions.",
          resolution:
            "Placed deterministic PostgreSQL/openFDA verification, 5 FastMCP servers, and Corrective RAG strictly ahead of tiered Gemini generation."
        }
      ],
      tradeoffs: [
        "Strict refusal logic means fewer conversational guesses—a deliberate clinical safety trade-off.",
        "Expressed university grant interest ($350K combined) is currently at follow-up discussion stage and is not yet awarded funding."
      ],
      statusNote:
        "Live and publicly deployed at mediguard.us.ci with public source code on GitHub. Following the CloudCamp 2026 live pitch, follow-up discussions are underway around potential DIU university grant support ($150K + $200K).",
      futureDirection: [
        "Pilot voice-enabled hospital kiosks and expand batch-level anti-counterfeit API partnerships.",
        "Scale from Dhaka clinics to hospital networks across South Asia and MENA."
      ]
    }
  },
  {
    slug: "admind",
    name: "AdMind",
    shortDescription:
      "Multi-crate pure-Rust SaaS backend built with Axum, SQLite (WAL + foreign keys), Argon2id authentication, API keys, background job workers, and strict workspace verification.",
    category: "Backend & Infrastructure",
    status: "Active Development",
    visibility: "Private",
    year: "2026",
    technologies: ["Rust", "Axum", "SQLite (WAL)", "Argon2id", "Docker"],
    artwork: "/artwork/admind.svg",
    featuredOnHome: true,
    homeOrder: 2,
    hasCaseStudy: true,
    caseStudy: {
      overview: [
        "AdMind is a private, pure-Rust multi-crate SaaS backend and server-rendered web application built around explicit boundaries, compile-time safety, and honest failure reporting.",
        "Its codebase avoids mocking unconfigured third-party services—when external advertising, AI, email, or payment credentials are missing, the system reports that explicitly rather than simulating success."
      ],
      problem: [
        "Backend services that mix configuration, persistence, domain rules, and HTTP handlers inside one flat project become hard to audit and test. AdMind explores building a disciplined SaaS foundation in Rust with clean crate-level separation."
      ],
      architecture: {
        caption: "Five-crate Rust workspace separating domain traits, configuration, storage, HTTP API, and runtime.",
        diagramKey: "admind",
        explanation:
          "The workspace splits responsibilities across admind-core (domain models, validation, trait interfaces), admind-config (centralized env validation & SecretString), admind-db (SQLite WAL pool, embedded migrations, repositories), admind-api (Axum routes, Argon2id auth, API keys, JobWorker, audit logs), and admind-server (binary entrypoint and graceful shutdown)."
      },
      decisions: [
        {
          decision: "Five-crate Cargo workspace architecture",
          alternatives: "Single monolithic binary crate",
          rationale:
            "Enforces compile-time dependency direction so domain models never depend on HTTP frameworks or raw SQL drivers."
        },
        {
          decision: "SQLite with WAL mode & foreign keys enabled",
          alternatives: "External database cluster for early phases",
          rationale:
            "Provides zero-dependency transactional durability with embedded migrations (0001–0002) and predictable local development."
        },
        {
          decision: "Argon2id password hashing & SecretString config",
          alternatives: "Plain env strings and legacy hashes",
          rationale:
            "Reduces accidental credential leaks in logs and uses modern memory-hard password hashing."
        }
      ],
      implementation: [
        {
          area: "Workspace & Tooling",
          details: [
            "Dedicated dev and verify PowerShell scripts running fmt, check, clippy (-D warnings), and automated tests.",
            "Dockerfile and docker-compose.yml alongside structured docs/.",
            "Graceful shutdown and background JobWorker inside admind-server."
          ]
        }
      ],
      challenges: [
        {
          challenge: "Keeping external provider integrations honest during staged development.",
          resolution:
            "Modeled explicit unconfigured states for external ad, AI, email, and payment providers rather than returning fake success payloads."
        }
      ],
      tradeoffs: [
        "SQLite WAL simplifies single-node deployments but will require migration to PostgreSQL if multi-instance horizontal writes are needed later.",
        "Multi-crate separation adds initial boilerplate in exchange for cleaner long-term maintainability."
      ],
      statusNote:
        "Active private Rust project (most recently pushed 29 December 2026). Repository, credentials, and roadmap docs remain private.",
      futureDirection: [
        "Complete live provider adapters for advertising, email, and billing workflows.",
        "Add PostgreSQL storage backend implementing the existing admind-core repository traits."
      ]
    }
  },
  {
    slug: "voiceops",
    name: "VoiceOPS",
    shortDescription:
      "Async-first multi-tenant AI voice operations and workflow automation platform with pluggable Twilio, Vapi, and Retell adapters, PostgreSQL RLS, and a visual flow engine.",
    category: "AI & Applied Research",
    status: "Active Development",
    visibility: "Private",
    year: "2026",
    technologies: ["FastAPI", "PostgreSQL RLS", "Redis / ARQ", "Next.js", "TypeScript"],
    artwork: "/artwork/voiceops.svg",
    featuredOnHome: true,
    homeOrder: 3,
    hasCaseStudy: true,
    caseStudy: {
      overview: [
        "VoiceOPS is a private, multi-tenant platform for orchestrating AI voice agents, inbound/outbound calls, and post-call workflow automations across agency and client workspaces.",
        "It decouples telephony providers (Twilio, Vapi, Retell) from an internal agent engine (orchestrator, state machine, policy engine, memory, RAG, tool registry) and a visual flow builder."
      ],
      problem: [
        "Many voice automation apps hard-code business logic to one telephony vendor and rely solely on application-level WHERE clauses for tenant isolation. That makes provider switching brittle and cross-tenant leaks easier to introduce."
      ],
      architecture: {
        caption: "Sanitized multi-tenant voice orchestration and async workflow execution.",
        diagramKey: "voiceops",
        explanation:
          "Normalized call events enter FastAPI with sliding-window rate limiting and RBAC checks. Every tenant-scoped query enforces organization membership plus PostgreSQL Row-Level Security (RLS). Agent orchestration runs inside modular policy/RAG/tool layers while Redis + ARQ workers execute background flows and webhooks."
      },
      decisions: [
        {
          decision: "PostgreSQL Row-Level Security (RLS) via app.current_organization_id",
          alternatives: "ORM filtering alone",
          rationale:
            "Provides defense-in-depth at the database layer so tenant boundaries hold even if an application query misses an explicit filter."
        },
        {
          decision: "Pluggable voice & auth provider adapters",
          alternatives: "Direct vendor SDK calls inside endpoints",
          rationale:
            "Allows swapping Twilio, Vapi, or Retell—and local JWT vs OIDC/Firebase JWKS auth—without rewriting core workflows."
        },
        {
          decision: "Async FastAPI + SQLAlchemy 2.x + Redis/ARQ",
          alternatives: "Blocking synchronous webhook handlers",
          rationale:
            "Keeps call-control endpoints responsive while heavy post-call automations run asynchronously."
        }
      ],
      implementation: [
        {
          area: "Backend Core & Multi-Tenancy",
          details: [
            "FastAPI, Pydantic v2, async SQLAlchemy 2.x (asyncpg), Alembic migrations, and structlog with sensitive-key redaction.",
            "RBAC roles (OWNER, ADMIN, MANAGER, OPERATOR, VIEWER), 2 MB request caps, and sliding-window rate limiting.",
            "Agency modules covering provisioning, branding, delegated access, custom domains, and reseller support."
          ]
        },
        {
          area: "Frontend & Visual Flows",
          details: [
            "Next.js frontend utilizing @xyflow/react for node-based flow configuration.",
            "Recharts analytics, React Hook Form + Zod validation, and Zustand state management."
          ]
        }
      ],
      challenges: [
        {
          challenge: "Preventing tenant leakage across nested reseller/agency structures.",
          resolution:
            "Combined explicit organization_members verification with database-level RLS policies."
        },
        {
          challenge: "Keeping logs clean during webhook bursts.",
          resolution:
            "Added redaction of sensitive keys inside structlog middleware before events are emitted."
        }
      ],
      tradeoffs: [
        "RLS and adapter abstractions increase initial architecture complexity compared to a single-tenant prototype.",
        "Async worker orchestration requires careful idempotency handling for retried webhooks."
      ],
      statusNote:
        "Active private development (Phase 2 backend architecture and Next.js frontend). Repository URLs and secrets remain private.",
      futureDirection: [
        "Expand end-to-end automated tests across provider adapters and agency provisioning.",
        "Deepen live call evaluation metrics and policy guardrails."
      ]
    }
  },
  {
    slug: "data-harbour",
    name: "Data Harbour",
    shortDescription:
      "Multi-tenant web extraction, document intelligence, and streaming data processing platform turning websites, APIs, and multi-format documents into validated datasets.",
    category: "Backend & Infrastructure",
    status: "Active Development",
    visibility: "Private",
    year: "2026",
    technologies: ["Python", "Playwright", "BeautifulSoup", "Docker"],
    artwork: "/artwork/data-harbour.svg",
    featuredOnHome: true,
    homeOrder: 4,
    hasCaseStudy: true,
    caseStudy: {
      overview: [
        "Data Harbour is a private SaaS platform built to turn websites, public REST/JSON APIs, and multi-format documents into structured, validated datasets with multi-tenant workspace isolation and automated change detection."
      ],
      problem: [
        "One-off scraping scripts break constantly due to pagination traps, JS-rendered DOMs, inconsistent document formats, and missing validation—making them unreliable for recurring operational pipelines."
      ],
      architecture: {
        caption: "Adapter-based ingestion with SSRF/loop guards flowing into isolated tenant datasets.",
        diagramKey: "data-harbour",
        explanation:
          "Modular extractors handle static HTML (BeautifulSoup/lxml), JS pages (Playwright), and REST/JSON APIs alongside PDF/DOCX/XLSX/CSV document ingestion. Extraction guards enforce SSRF protections and pagination loop detection before normalization and deduplication."
      },
      decisions: [
        {
          decision: "Tiered adapters (static parser vs Playwright vs API)",
          alternatives: "Always running headless Chromium",
          rationale:
            "Reserving browser automation for JS-heavy targets avoids unnecessary memory and CPU overhead."
        },
        {
          decision: "Explicit SSRF & pagination-cycle guards",
          alternatives: "Unbounded recursive crawls",
          rationale:
            "Prevents accidental internal-network fetches and infinite crawl loops across page-number, offset/limit, cursor, and next-link APIs."
        }
      ],
      implementation: [
        {
          area: "Universal Extraction & Ops",
          details: [
            "Supports PDF, DOCX, XLSX, CSV, TXT, HTML, JSON, and XML ingestion.",
            "Docker Compose configs for both local and production environments.",
            "Separated Backend, Frontend, docs, ops, and CHANGELOG tracking."
          ]
        }
      ],
      challenges: [
        {
          challenge: "Preventing duplicate records and endless loops during multi-page extraction.",
          resolution:
            "Tracked pagination state with explicit loop detection and streaming deduplication before storage."
        }
      ],
      tradeoffs: [
        "Supporting both browser rendering and document parsers widens the dependency footprint, mitigated by modular adapters."
      ],
      statusNote:
        "Active private repository. Source code and deployment configs are intentionally kept private.",
      futureDirection: [
        "Harden scheduled change-detection notifications and structured export reporting."
      ]
    }
  },
  {
    slug: "clientforge",
    name: "ClientForge",
    shortDescription:
      "Multi-tenant B2B SaaS platform for managing clients, projects, proposals, invoices, and Stripe payments—backed by a dedicated Django 5.1 + PostgreSQL 17 modular monolith.",
    category: "Featured Systems",
    status: "Active Development",
    visibility: "Private",
    year: "2026",
    technologies: ["Next.js", "Django 5.1", "PostgreSQL 17", "Stripe"],
    artwork: "/artwork/clientforge.svg",
    featuredOnHome: false,
    hasCaseStudy: true,
    caseStudy: {
      overview: [
        "ClientForge spans two private repositories—a Next.js 16 / React 19 frontend and a dedicated Django 5.1 + PostgreSQL 17 backend (ClientForge-Backend)—designed for multi-tenant isolation, deterministic financial integrity, and auditability."
      ],
      problem: [
        "Multi-tenant operations and HR/billing tools must never allow cross-organization reads or floating-point rounding drift in invoices and payroll-related calculations."
      ],
      architecture: {
        caption: "Decoupled Next.js workspace and Django 5.1 modular monolith with PostgreSQL 17.",
        diagramKey: "clientforge",
        explanation:
          "Server-side tenant middleware scopes every ORM query to the verified organization context, uses Decimal precision and row-level concurrency locks for financial mutations, and reconciles Stripe webhooks idempotently."
      },
      decisions: [
        {
          decision: "Modular monolith (Django 5.1 + PostgreSQL 17)",
          alternatives: "Early microservices split",
          rationale:
            "Preserves transactional ACID guarantees across tenant, project, and billing boundaries without distributed-transaction overhead."
        },
        {
          decision: "Strict Decimal arithmetic & concurrency locks",
          alternatives: "Floating-point invoice math",
          rationale:
            "Eliminates rounding bugs and race conditions during concurrent invoice operations."
        }
      ],
      implementation: [
        {
          area: "Backend & Documentation",
          details: [
            "Dedicated ARCHITECTURE_CASE_STUDY.md, API_DOCUMENTATION.md, and verify_e2e_integration.py suite.",
            "Dockerfile and docker-compose.yml configurations.",
            "Separate Next.js frontend repository with reference specification."
          ]
        }
      ],
      challenges: [
        {
          challenge: "Guaranteeing strict tenant isolation across nested relational models.",
          resolution:
            "Enforced server-side tenancy boundaries across middleware, permissions, and queryset managers."
        }
      ],
      tradeoffs: [
        "Splitting frontend and backend into separate repositories requires tighter API contract versioning, documented via API_DOCUMENTATION.md."
      ],
      statusNote:
        "Private dual-repository system (ClientForge + ClientForge-Backend). Private repo URLs and live credentials are intentionally excluded.",
      futureDirection: [
        "Consolidate deployment automation and expand end-to-end financial audit coverage."
      ]
    }
  },
  {
    slug: "primus",
    name: "Primus",
    shortDescription:
      "Enterprise data integrity, synchronization, and recovery engine built to detect divergence between HubSpot CRM and QuickBooks Online and verify every recovery independently.",
    category: "Backend & Infrastructure",
    status: "Architecture Concept",
    visibility: "Private",
    year: "2026",
    technologies: ["TypeScript", "PostgreSQL", "Data Reconciliation"],
    artwork: "/artwork/primus.svg",
    featuredOnHome: false,
    hasCaseStudy: true,
    caseStudy: {
      overview: [
        "Primus is a private reliability-engineering system designed around one strict principle: never represent an operation as successful merely because an API request returned HTTP 200.",
        "Targeting synchronization between HubSpot CRM and QuickBooks Online, it explicitly separates requested, queued, executed, acknowledged, uncertain, independently verified, and resolved states."
      ],
      problem: [
        "When business records drift between CRM and accounting systems, silent partial failures corrupt reporting and erode operator trust."
      ],
      architecture: {
        caption: "Observation, divergence detection, controlled recovery, and independent verification.",
        diagramKey: "primus",
        explanation:
          "Primus observes records across HubSpot CRM and QuickBooks Online, isolates discrepancies, runs controlled recovery steps, and independently re-verifies final state before marking an incident resolved."
      },
      decisions: [
        {
          decision: "Explicit 7-stage operation outcome state machine",
          alternatives: "Binary success/failure booleans",
          rationale:
            "Distributed writes can acknowledge without reflecting final consistency; modeling uncertainty prevents silent data corruption."
        }
      ],
      implementation: [
        {
          area: "Current Scope",
          details: [
            "Core architecture documentation and TypeScript frontend foundation.",
            "Designed as a two-experience product (public site + operational reliability layer)."
          ]
        }
      ],
      challenges: [
        {
          challenge: "Modeling ambiguous outcomes when external SaaS APIs time out after accepting writes.",
          resolution:
            "Introduced an explicit 'uncertain' state that triggers independent read-back verification before retrying."
        }
      ],
      tradeoffs: [
        "Read-back verification adds extra API calls, which is worth the cost when accounting accuracy is at stake."
      ],
      statusNote:
        "Early-stage private architecture and frontend exploration. Full HubSpot/QuickBooks live connectors are not yet shipped.",
      futureDirection: [
        "Implement live webhook ingestion and sandbox reconciliation tests."
      ]
    }
  },
  {
    slug: "omnios",
    name: "OmniOS",
    shortDescription:
      "Omnichannel commerce operating system unifying social inboxes, marketplace orders, and courier fulfillment for Bangladesh-first D2C brands and multi-channel retailers.",
    category: "Featured Systems",
    status: "Active Development",
    visibility: "Private",
    year: "2026",
    technologies: ["TypeScript", "Next.js 14", "Express.js", "Tailwind CSS", "Jest"],
    artwork: "/artwork/omnios.svg",
    featuredOnHome: false,
    hasCaseStudy: true,
    caseStudy: {
      overview: [
        "OmniOS consolidates social messaging, storefront orders, and courier fulfillment workflows into a unified TypeScript workspace for D2C brands and multi-channel retailers."
      ],
      problem: [
        "Sellers juggling multiple chat inboxes, marketplaces, and courier dashboards lose orders and duplicate manual work daily."
      ],
      architecture: {
        caption: "Normalized hub-and-spoke order pipeline from channels to courier fulfillment.",
        diagramKey: "omnios",
        explanation:
          "Incoming social and marketplace events normalize inside the Express.js API into one order queue managed in Next.js 14, then dispatch out through courier fulfillment integrations."
      },
      decisions: [
        {
          decision: "Full-stack TypeScript monorepo (client + server)",
          alternatives: "Mixed-language MVP",
          rationale:
            "Shared types simplify order status transitions and courier payload validation."
        }
      ],
      implementation: [
        {
          area: "Structure & Testing",
          details: [
            "Cleanly separated client (Next.js 14 App Router, Tailwind CSS) and server (Express.js).",
            "Automated test coverage with Jest and documented RedX integration verification."
          ]
        }
      ],
      challenges: [
        {
          challenge: "Unifying inconsistent order states across chat threads and courier APIs.",
          resolution:
            "Mapped external events into a single internal order lifecycle prior to fulfillment."
        }
      ],
      tradeoffs: [
        "Single Express.js service keeps iteration simple early on; high webhook throughput would later warrant a queue tier."
      ],
      statusNote:
        "Private repository in active development. Proprietary code and merchant data remain excluded.",
      futureDirection: [
        "Expand courier adapters and automated reconciliation reporting."
      ]
    }
  },
  {
    slug: "bhara-koto",
    name: "Bhara Koto",
    shortDescription:
      "Map-first public transit discovery and crowd-verified fare intelligence platform for Bangladesh featuring a BRTA CNG engine, DMTCL 16-station Metro Rail matrix, and MapLibre GL.",
    category: "Backend & Infrastructure",
    status: "Active Development",
    visibility: "Private",
    year: "2026",
    technologies: ["Django REST", "PostgreSQL", "Next.js 16", "MapLibre GL"],
    artwork: "/artwork/bhara-koto.svg",
    featuredOnHome: false,
    hasCaseStudy: true,
    caseStudy: {
      overview: [
        "Bhara Koto ('How much is the fare?') is a civic software platform bringing searchable, official, and crowd-verified public transit fares to commuters across Bangladesh."
      ],
      problem: [
        "Official fare guidelines are frequently locked inside static PDFs that are impractical to check quickly on mobile phones during daily commutes."
      ],
      architecture: {
        caption: "MapLibre GL vector client backed by Django GIS/transit apps and fare matrices.",
        diagramKey: "bhara-koto",
        explanation:
          "The Django REST backend separates locations, transit corridors, fares (BRTA CNG & DMTCL 16-station Metro Rail matrix), and community contributions, serving fast JSON lookups to the Next.js 16 + MapLibre GL JS (OpenFreeMap) frontend."
      },
      decisions: [
        {
          decision: "MapLibre GL JS + OpenFreeMap vector tiles",
          alternatives: "Proprietary paid map APIs",
          rationale:
            "Avoids recurring per-load API costs while keeping map rendering fast and open."
        }
      ],
      implementation: [
        {
          area: "Backend Modules",
          details: [
            "Dedicated Django apps for locations, transit, fares, and contributions.",
            "Next.js 16 App Router frontend paired with structured data/ and docs/."
          ]
        }
      ],
      challenges: [
        {
          challenge: "Modeling diverse fare rules across buses, CNGs, and Dhaka Metro Rail.",
          resolution:
            "Built dedicated calculation engines for BRTA CNG formulas and the 16-station DMTCL Metro Rail fare matrix."
        }
      ],
      tradeoffs: [
        "Crowd-verified fares require moderation workflows to protect accuracy."
      ],
      statusNote:
        "Private repository in active development. Public launch pending dataset review.",
      futureDirection: [
        "Expand inter-district bus routes and publish sanitized open fare references."
      ]
    }
  },
  {
    slug: "ashenfall",
    name: "Ashenfall: Echoes of the Forgotten Crown",
    shortDescription:
      "Independent 2D atmospheric action-RPG and Metroidvania game built in Unity and C#, exploring kinematic character control, combat feel, and state-machine boss AI.",
    category: "Tools & Experiments",
    status: "Active Development",
    visibility: "Private",
    year: "2026",
    technologies: ["C#", "Unity", "Physics2D"],
    artwork: "/artwork/ashenfall.svg",
    featuredOnHome: false,
    hasCaseStudy: false
  },
  {
    slug: "flight-deal-finder",
    name: "Flight Deal Finder",
    shortDescription:
      "Modular Python script tracking flight prices via SerpApi with requests-cache and automated Twilio WhatsApp alerts when fares drop below target thresholds.",
    category: "Tools & Experiments",
    status: "Functional",
    visibility: "Public",
    year: "2026",
    technologies: ["Python", "SerpApi", "Twilio", "requests-cache"],
    artwork: "/artwork/flight-deal-finder.svg",
    featuredOnHome: false,
    hasCaseStudy: false,
    repoUrl: "https://github.com/dibyasarothidibya-lang/Flight-Deal-Finder"
  },
  {
    slug: "quizzler",
    name: "Quizzler",
    shortDescription:
      "Object-oriented Tkinter desktop trivia app fetching live questions from the Open Trivia Database API with HTML entity decoding and score tracking.",
    category: "Tools & Experiments",
    status: "Functional",
    visibility: "Public",
    year: "2026",
    technologies: ["Python", "Tkinter", "OpenTDB API"],
    artwork: "/artwork/quizzler.svg",
    featuredOnHome: false,
    hasCaseStudy: false,
    repoUrl: "https://github.com/dibyasarothidibya-lang/Quizzler-Desktop-Quiz-App"
  },
  {
    slug: "clean-blog",
    name: "Clean Blog",
    shortDescription:
      "Server-rendered blog web application built with Python, Flask, Jinja2 template partials, and Bootstrap.",
    category: "Tools & Experiments",
    status: "Functional",
    visibility: "Public",
    year: "2026",
    technologies: ["Python", "Flask", "Jinja2", "Bootstrap"],
    artwork: "/artwork/clean-blog.svg",
    featuredOnHome: false,
    hasCaseStudy: false,
    repoUrl: "https://github.com/dibyasarothidibya-lang/Clean-Blog-Flask-Bootstrap"
  },
  {
    slug: "personal-site",
    name: "dibyasarothi.is-a.dev",
    shortDescription:
      "This engineering portfolio and case-study archive, built with Next.js static export, custom editorial artwork, and SVG system diagrams.",
    category: "Tools & Experiments",
    status: "Shipped",
    visibility: "Public",
    year: "2026",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    artwork: "/artwork/personal-site.svg",
    featuredOnHome: false,
    hasCaseStudy: false,
    liveUrl: "https://dibyasarothi.is-a.dev",
    repoUrl: "https://github.com/dibyasarothidibya-lang/dibyasarothi-portfolio"
  },
  {
    slug: "data-entry-automation",
    name: "Data Entry Automation Bot",
    shortDescription:
      "Resilient Python web scraping and automated form-submission pipeline turning dynamic web listings into structured spreadsheet records via BeautifulSoup and Selenium WebDriver.",
    category: "Backend & Infrastructure",
    status: "Functional",
    visibility: "Public",
    year: "2026",
    technologies: ["Python", "Selenium", "BeautifulSoup"],
    artwork: "/artwork/data-entry-automation.svg",
    featuredOnHome: false,
    hasCaseStudy: false,
    repoUrl: "https://github.com/dibyasarothidibya-lang/Data-Entry-Automation-Bot"
  },
  {
    slug: "gym-booking-bot",
    name: "Gym Class Booking Bot",
    shortDescription:
      "Automated Selenium WebDriver reservation engine with persistent Chrome profiles, network retry resilience, and post-submission booking verification.",
    category: "Tools & Experiments",
    status: "Functional",
    visibility: "Public",
    year: "2026",
    technologies: ["Python", "Selenium"],
    artwork: "/artwork/gym-booking-bot.svg",
    featuredOnHome: false,
    hasCaseStudy: false,
    repoUrl: "https://github.com/dibyasarothidibya-lang/Gym-Class-Booking-Bot"
  },
  {
    slug: "french-cards",
    name: "Language Learning French Cards",
    shortDescription:
      "Interactive Tkinter flashcard desktop trainer featuring auto-flip timers, manual recall controls, and Pandas-backed vocabulary progress persistence.",
    category: "Tools & Experiments",
    status: "Functional",
    visibility: "Public",
    year: "2026",
    technologies: ["Python", "Tkinter", "Pandas"],
    artwork: "/artwork/french-cards.svg",
    featuredOnHome: false,
    hasCaseStudy: false,
    repoUrl: "https://github.com/dibyasarothidibya-lang/Language-Learning-FRENCH-CARDS"
  }
];

export const CAPABILITY_GROUPS = [
  {
    index: "01",
    title: "Languages",
    builtWith: ["Python", "TypeScript", "JavaScript", "Rust", "SQL"],
    exploring: ["C# (Unity game loops)"]
  },
  {
    index: "02",
    title: "Backend Engineering",
    builtWith: ["Django & DRF", "FastAPI", "Axum (Rust)", "Flask", "Express.js", "Auth & RBAC"],
    exploring: ["Multi-tenant RLS patterns", "Async worker orchestration"]
  },
  {
    index: "03",
    title: "Frontend",
    builtWith: ["Next.js (App Router)", "React", "Tailwind CSS", "MapLibre GL"],
    exploring: ["Visual flow UIs (@xyflow/react)", "Editorial design systems"]
  },
  {
    index: "04",
    title: "Data & Infrastructure",
    builtWith: ["PostgreSQL", "SQLite (WAL)", "Redis", "Docker Compose", "Firebase Hosting"],
    exploring: ["Data reconciliation invariants", "Observability & rate limiting"]
  },
  {
    index: "05",
    title: "Applied AI & Automation",
    builtWith: ["Schema-gated AI explanations", "RAG lookups", "Playwright / Selenium extraction", "Document ingestion"],
    exploring: ["Deterministic evaluation harnesses"]
  }
];

export const VERIFIED_CREDENTIALS = {
  cloudcamp2026: {
    title: "Certificate of Participation — Idea to Unicorn",
    event: "The International AI Builders Congress 2026",
    organizer: "CloudCamp Bangladesh · Co-organized by Daffodil International University",
    date: "26 December 2026",
    projectShowcased: "MediGuard AI",
    tableLocation: "Table 1-M-02-07 · Zone Ground Floor · Main Hall",
    signatories: [
      "Mohammad Mahdee-uz Zaman — Founder and Chairman, CloudCamp Bangladesh",
      "Professor Dr. Md. Fokhray Hossain — Dean, Faculty of Science and Information Technology; Convener, International AI Builders Congress 2026, Daffodil International University"
    ],
    certificateImage: "/credentials/cloudcamp-2026-certificate.jpg",
    tableCardImage: "/credentials/cloudcamp-2026-mediguard-card.jpg",
    pitchScriptImage: "/credentials/mediguard-pitch-script.jpg",
    grantInterest: {
      totalPotential: "$350,000 USD",
      statusLabel: "Expressed Interest · Follow-Up Stage",
      note: "Following the 3-minute live pitch at The International AI Builders Congress 2026, two Daffodil International University professors expressed potential university grant interest totaling $350,000 USD. These are active follow-up discussions, not awarded funding.",
      items: [
        {
          source: "Daffodil International University Professor #1",
          amount: "$150,000 USD",
          focus: "Stopping counterfeit medicine production in Bangladesh",
          detail:
            "Asked how MediGuard AI prevents counterfeits. After walking through the 2-step, phone-number-bound QR scanning flow—binding the buyer's phone number to a unique package batch and serial number before displaying verification data, flagging forged or reused scans as fake—he responded positively and said he would explore it further and follow up."
        },
        {
          source: "Daffodil International University Professor #2",
          amount: "$200,000 USD",
          focus: "University grant budget interest",
          detail:
            "Requested an overview of the full MediGuard AI architecture and platform, responded strongly to the live pitch, and expressed interest from a $200,000 USD university grant budget."
        }
      ]
    }
  },
  projectArchivePhotos: [
    {
      title: "MediGuard AI — Multi-Device Ecosystem",
      image: "/images/projects/mediguard-ecosystem.png",
      caption: "Desktop, tablet, and mobile responsive verification interface."
    },
    {
      title: "MediGuard AI — Brand Identity",
      image: "/images/projects/mediguard-logo.png",
      caption: "Official platform mark representing pharmaceutical safety and verification."
    },
    {
      title: "ClientForge — Platform Identity",
      image: "/images/projects/clientforge-logo.jpg",
      caption: "Multi-tenant B2B client operations and billing platform identity."
    },
    {
      title: "Bhara Koto — Platform Identity",
      image: "/images/projects/bhara-koto-logo.png",
      caption: "Public transit fare transparency platform for Bangladesh commuters."
    },
    {
      title: "Bhara Koto — Dhaka Metro Rail Matrix",
      image: "/images/projects/bhara-koto-metro.jpg",
      caption: "Reference matrix modeling Dhaka Metro Rail stations and fare stages."
    },
    {
      title: "Ashenfall — Boss Combat Encounter",
      image: "/images/projects/ashenfall-boss.png",
      caption: "In-engine playmode frame driven by hierarchical finite state machines and URP lighting."
    },
    {
      title: "Ashenfall — Combat & Traversal Loop",
      image: "/images/projects/ashenfall-gameplay.png",
      caption: "Kinematic 2D character controller testing slope navigation and frame-buffered attacks."
    }
  ],
  education: [
    {
      title: "Higher Secondary Certificate (HSC) — Science",
      organization: "Board of Intermediate and Secondary Education, Bangladesh",
      period: "2025",
      detail: "GPA 5.00 / 5.00"
    },
    {
      title: "Secondary School Certificate (SSC) — Science",
      organization: "Board of Intermediate and Secondary Education, Bangladesh",
      period: "2023",
      detail: "Golden GPA 5.00 / 5.00"
    }
  ],
  language: {
    title: "IELTS Academic",
    organization: "IDP / British Council",
    period: "2025",
    detail: "7.0 Overall Band Score"
  },
  coursework: [
    {
      title: "100 Days of Code: Complete Python Pro Bootcamp",
      issuer: "Udemy / London App Brewery",
      year: "2024"
    },
    {
      title: "Machine Learning Specialization",
      issuer: "DeepLearning.AI / Stanford Online",
      year: "2024–2025"
    }
  ],
  recognition: [
    {
      title: "Sergeant, Bangladesh National Cadet Corps (BNCC)",
      organization: "Ministry of Defence, Bangladesh",
      period: "2023–2025",
      detail: "Led cadet squads in drills, discipline, and operational coordination."
    },
    {
      title: "Documentary Scriptwriting Recognition",
      organization: "Institutional Media & Creative Board",
      period: "2024",
      detail: "Recognized for structured narrative scriptwriting on regional history and education."
    }
  ]
};

export function getWorkBySlug(slug: string): WorkItem | undefined {
  return WORK_ITEMS.find((item) => item.slug === slug);
}

export function getFeaturedHomeWork(): WorkItem[] {
  return WORK_ITEMS.filter((item) => item.featuredOnHome).sort(
    (a, b) => (a.homeOrder ?? 99) - (b.homeOrder ?? 99)
  );
}
