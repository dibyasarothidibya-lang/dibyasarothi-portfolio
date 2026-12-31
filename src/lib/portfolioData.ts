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
    | "data-harbour"
    | "voiceops"
    | "clientforge"
    | "omnios"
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
  statusNote: string;
  codeExcerpt?: {
    title: string;
    language: string;
    snippet: string;
  };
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
  roleLine: "Software Developer · Backend Engineering · Full-Stack Systems · Applied AI",
  heroHeadline: "Building reliable backend systems and practical software.",
  heroSummary:
    "I design and implement web applications, APIs, data pipelines, and applied AI tools in Python and TypeScript. My focus is on clear architecture, relational data integrity, and software that holds up under real constraints.",
  email: "dibyasarothidibya@gmail.com",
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
      "Medicine verification platform for Bangladesh combining GS1 DataMatrix barcode scanning, a DGDA-aligned local drug catalogue, and structured openFDA safety lookups.",
    category: "Featured Systems",
    status: "Shipped",
    visibility: "Public",
    year: "2026",
    technologies: ["Django REST", "PostgreSQL", "Next.js", "TypeScript", "Firebase"],
    artwork: "/artwork/mediguard.svg",
    featuredOnHome: true,
    homeOrder: 1,
    hasCaseStudy: true,
    liveUrl: "https://mediguard.us.ci/",
    repoUrl: "https://github.com/dibyasarothidibya-lang/Mediguard-AI",
    caseStudy: {
      overview: [
        "MediGuard AI is a full-stack medicine verification and pharmaceutical safety assistant built for users in Bangladesh. It pairs a normalized PostgreSQL drug catalogue with barcode/QR scanning, prescription workflows, and constrained AI explanations.",
        "The core design principle is straightforward: deterministic registry data is the source of truth, and language models are only used to explain retrieved facts in plain language."
      ],
      problem: [
        "Counterfeit, expired, and mislabeled medicines remain a serious public safety issue. At the same time, patients and caregivers rarely have fast, searchable access to verified generic equivalents, manufacturer records, or safety notices from official formularies.",
        "Directly asking a general-purpose LLM about medications introduces unacceptable hallucination risks. A useful system needed structured verification first and readable explanation second."
      ],
      architecture: {
        caption: "Dual-tier verification architecture: deterministic registry lookup gates every AI explanation.",
        diagramKey: "mediguard",
        explanation:
          "Client requests enter the Next.js frontend (with HTML5 QR/DataMatrix camera decoding) and authenticate via Firebase. The Django REST API resolves barcodes and fuzzy brand/generic queries against PostgreSQL and openFDA before invoking a schema-validated explanation step."
      },
      decisions: [
        {
          decision: "Relational PostgreSQL catalogue as primary truth",
          alternatives: "Vector-only semantic retrieval",
          rationale:
            "Exact medicine identification requires foreign keys across generic molecules, brands, dosages, and manufacturers. Vector similarity alone risks confusing similarly named drugs."
        },
        {
          decision: "Schema-validated AI output layer",
          alternatives: "Unconstrained streaming chat completions",
          rationale:
            "Every structured response is checked against expected fields before display; if a claim lacks backing from retrieved records, the system falls back to raw formulary data."
        },
        {
          decision: "Firebase authentication with server-side verification",
          alternatives: "Custom password auth for MVP",
          rationale:
            "Offloads credential security and token revocation handling while keeping authorization boundaries enforced inside Django endpoints."
        }
      ],
      implementation: [
        {
          area: "Backend API & Catalogue",
          details: [
            "Django REST backend structured into dedicated apps for accounts and medicines.",
            "Normalized relational tables covering local DGDA-aligned medicine records, generics, and manufacturer metadata.",
            "openFDA retrieval integration for complementary safety and labeling context."
          ]
        },
        {
          area: "Frontend & Verification Flow",
          details: [
            "Next.js App Router frontend written in strict TypeScript with Tailwind CSS.",
            "Browser-based QR and GS1 DataMatrix scanning via html5-qrcode.",
            "Accessible, mobile-first presentation tailored for fast lookups on everyday phones."
          ]
        }
      ],
      challenges: [
        {
          challenge: "Preventing misleading answers on unrecognized or misspelled medicine names.",
          resolution:
            "Required deterministic lookup hits before generating summaries and tuned fuzzy matching carefully so nonexistent brands return an explicit not-found state."
        },
        {
          challenge: "Keeping verification fast across mobile networks.",
          resolution:
            "Separated barcode parsing on the client from lightweight JSON lookups on the API, avoiding unnecessary media round-trips for standard code scans."
        }
      ],
      statusNote:
        "Live and publicly deployed at mediguard.us.ci with full public source code available on GitHub. Ongoing refinements focus on expanding data coverage and safety edge cases."
    }
  },
  {
    slug: "data-harbour",
    name: "Data Harbour",
    shortDescription:
      "Multi-tenant web extraction, document intelligence, and streaming data processing platform turning websites, APIs, and multi-format documents into structured datasets.",
    category: "Backend & Infrastructure",
    status: "Active Development",
    visibility: "Private",
    year: "2026",
    technologies: ["Python", "Playwright", "BeautifulSoup", "Docker"],
    artwork: "/artwork/data-harbour.svg",
    featuredOnHome: true,
    homeOrder: 2,
    hasCaseStudy: true,
    caseStudy: {
      overview: [
        "Data Harbour is a private multi-tenant data extraction and processing platform designed to transform websites, REST/JSON APIs, and multi-format documents into clean, validated datasets.",
        "Instead of one-off brittle scraping scripts, it organizes extraction into reusable adapters with workspace isolation, change detection, and structured output validation."
      ],
      problem: [
        "Teams frequently rely on fragile scripts to gather web data and parse PDFs, spreadsheets, or HTML tables. Pagination loops, dynamic JavaScript rendering, malformed records, and accidental cross-workspace data mixing quickly make ad-hoc scripts unmaintainable."
      ],
      architecture: {
        caption: "Sanitized extraction pipeline from heterogeneous sources to validated tenant-scoped datasets.",
        diagramKey: "data-harbour",
        explanation:
          "Modular source adapters ingest static HTML (BeautifulSoup/lxml), JS-rendered pages (Playwright), REST APIs, and documents (PDF, DOCX, XLSX, CSV). Outputs pass through pagination guards, SSRF protections, deduplication, and validation before landing in isolated tenant workspaces."
      },
      decisions: [
        {
          decision: "Adapter-based ingestion layer",
          alternatives: "Single monolithic browser-based scraper",
          rationale:
            "Running a headless browser for every page wastes compute. Routing static HTML and JSON APIs to lightweight parsers keeps throughput high while reserving Playwright for JS-heavy targets."
        },
        {
          decision: "Explicit pagination & SSRF guards",
          alternatives: "Blind recursive link following",
          rationale:
            "Pagination strategies (page number, offset/limit, cursor, next link) include loop detection, and outbound fetches are restricted against internal network targets."
        }
      ],
      implementation: [
        {
          area: "Universal Extraction Engine",
          details: [
            "Dedicated adapters for static HTML, Playwright-rendered pages, and REST/JSON endpoints.",
            "Pagination handlers supporting page number, offset/limit, cursor, and next-link traversal with loop detection.",
            "Multi-format document ingestion covering PDF, DOCX, XLSX, CSV, TXT, HTML, JSON, and XML."
          ]
        },
        {
          area: "Operations & Deployment",
          details: [
            "Separated Backend, Frontend, docs, and ops directories.",
            "Containerized with Docker Compose for local and production-oriented environments.",
            "Change detection and structured reporting workflows."
          ]
        }
      ],
      challenges: [
        {
          challenge: "Preventing infinite pagination loops and duplicate records across long runs.",
          resolution:
            "Introduced cursor/link cycle tracking and streaming deduplication prior to dataset persistence."
        },
        {
          challenge: "Safely fetching arbitrary user-supplied target URLs.",
          resolution:
            "Added SSRF protection checks before dispatching outbound extraction jobs."
        }
      ],
      statusNote:
        "Active private engineering project. Source repository, internal configs, and deployment credentials are intentionally kept private."
    }
  },
  {
    slug: "voiceops",
    name: "VoiceOPS",
    shortDescription:
      "Multi-tenant AI voice operations and workflow automation platform with pluggable Twilio, Vapi, and Retell adapters, PostgreSQL RLS, and a visual flow engine.",
    category: "AI & Applied Research",
    status: "Active Development",
    visibility: "Private",
    year: "2026",
    technologies: ["FastAPI", "PostgreSQL", "Redis", "Next.js", "TypeScript"],
    artwork: "/artwork/voiceops.svg",
    featuredOnHome: true,
    homeOrder: 3,
    hasCaseStudy: true,
    caseStudy: {
      overview: [
        "VoiceOPS is a private, async-first multi-tenant platform for orchestrating AI voice agents, inbound/outbound calls, and automated post-call workflows.",
        "It separates voice provider integrations (Twilio, Vapi, Retell) from the internal agent state machine, policy engine, RAG pipeline, and visual workflow editor."
      ],
      problem: [
        "Voice automation products often couple business logic directly to a single telephony vendor. Switching providers or isolating multiple client organizations becomes costly and error-prone without clean adapter boundaries and database-level tenant isolation."
      ],
      architecture: {
        caption: "Sanitized multi-tenant voice orchestration and workflow execution architecture.",
        diagramKey: "voiceops",
        explanation:
          "Voice provider adapters normalize incoming call events and webhooks into the FastAPI backend. Requests pass through RBAC and PostgreSQL Row-Level Security (RLS), route through the agent orchestrator (state machine, policy, memory, RAG, tools), and enqueue async jobs on Redis + ARQ."
      },
      decisions: [
        {
          decision: "PostgreSQL Row-Level Security (RLS) for multi-tenancy",
          alternatives: "Application-layer WHERE filters only",
          rationale:
            "Setting organization context at the database session level adds a hard defense-in-depth guarantee alongside API membership verification."
        },
        {
          decision: "Pluggable voice provider & auth adapters",
          alternatives: "Tight coupling to a single telephony SDK",
          rationale:
            "Abstracting Twilio, Vapi, and Retell behind a shared adapter contract keeps workflow logic portable and testable."
        },
        {
          decision: "Async FastAPI + SQLAlchemy 2.x + Redis/ARQ",
          alternatives: "Synchronous request-response call processing",
          rationale:
            "Voice events and webhook fan-out are I/O-heavy; async workers prevent slow downstream integrations from blocking call control paths."
        }
      ],
      implementation: [
        {
          area: "Backend Core & Security",
          details: [
            "FastAPI, Pydantic v2, SQLAlchemy 2.x async (asyncpg), Alembic migrations, and Redis + ARQ worker tier.",
            "PostgreSQL RLS policies enforcing tenant isolation via app.current_organization_id.",
            "RBAC roles (OWNER, ADMIN, MANAGER, OPERATOR, VIEWER), request size limits, sliding-window rate limiting, and sensitive-key redaction in structured logs."
          ]
        },
        {
          area: "Agent & Flow Engines",
          details: [
            "Modular agent_engine covering LLM providers, memory, policy evaluation, RAG, state machine, and tool registry.",
            "Next.js frontend using @xyflow/react for visual flow configuration, Recharts for analytics, and Zustand/React Hook Form."
          ]
        }
      ],
      challenges: [
        {
          challenge: "Keeping tenant data strictly separated across agency/reseller hierarchies.",
          resolution:
            "Combined explicit organization membership verification in API endpoints with database-enforced RLS policies and dedicated agency provisioning modules."
        },
        {
          challenge: "Handling webhook bursts without exposing secrets in observability logs.",
          resolution:
            "Applied sliding-window rate limiting, 2 MB body caps, and structlog key redaction at the middleware layer."
        }
      ],
      statusNote:
        "Active private development (Phase 2 backend architecture and Next.js frontend in place). Repository URLs, secrets, and customer configurations are kept private."
    }
  },
  {
    slug: "clientforge",
    name: "ClientForge",
    shortDescription:
      "Multi-tenant SaaS platform for freelancers and agencies to manage clients, projects, proposals, invoices, and Stripe payments with strict organization isolation.",
    category: "Featured Systems",
    status: "Active Development",
    visibility: "Private",
    year: "2026",
    technologies: ["Next.js", "Django", "PostgreSQL", "Stripe"],
    artwork: "/artwork/clientforge.svg",
    featuredOnHome: true,
    homeOrder: 4,
    hasCaseStudy: true,
    caseStudy: {
      overview: [
        "ClientForge is a private multi-tenant B2B operations platform built for agencies and independent consultants to centralize client accounts, project contracts, proposals, invoicing, and payment workflows."
      ],
      problem: [
        "Small agencies frequently juggle disconnected spreadsheets, proposal docs, and billing links. Worse, multi-tenant web tools built quickly often leak state across client workspaces or treat financial calculations carelessly."
      ],
      architecture: {
        caption: "Sanitized multi-tenant request lifecycle and billing webhook verification flow.",
        diagramKey: "clientforge",
        explanation:
          "The Next.js workspace client passes organization context to the Django REST backend. Middleware verifies membership and role permissions, scopes ORM queries to the active tenant, and processes Stripe webhooks through idempotent verification handlers."
      },
      decisions: [
        {
          decision: "Shared database with strict tenant-scoped managers",
          alternatives: "Separate database per tenant",
          rationale:
            "Simplifies connection pooling, migrations, and backups while enforcing organization boundaries programmatically across every queryset."
        },
        {
          decision: "Decimal precision & idempotent billing webhooks",
          alternatives: "Floating-point totals and unguarded webhook handlers",
          rationale:
            "Eliminates rounding drift in line-item invoices and prevents duplicate subscription updates during webhook retries."
        }
      ],
      implementation: [
        {
          area: "Workspace & Billing",
          details: [
            "Next.js frontend and Django backend organized around isolated organization memberships and roles.",
            "Double-entry-inspired line-item invoicing, tax calculations, and Stripe integration.",
            "Docker Compose orchestration and structured reference specification documentation."
          ]
        }
      ],
      challenges: [
        {
          challenge: "Preventing accidental cross-tenant access on nested relational lookups.",
          resolution:
            "Scoped default queries by active organization context and enforced membership checks at the middleware boundary."
        }
      ],
      statusNote:
        "Private project under active refinement. Private repository URLs and live infrastructure details are intentionally omitted."
    }
  },
  {
    slug: "omnios",
    name: "OmniOS",
    shortDescription:
      "Omnichannel commerce operating system unifying social inboxes, marketplace orders, and courier fulfillment for D2C brands and multi-channel retailers.",
    category: "Featured Systems",
    status: "Active Development",
    visibility: "Private",
    year: "2026",
    technologies: ["TypeScript", "Next.js", "Express.js", "Tailwind CSS"],
    artwork: "/artwork/omnios.svg",
    featuredOnHome: false,
    hasCaseStudy: true,
    caseStudy: {
      overview: [
        "OmniOS is a private omnichannel commerce operating system designed for Bangladesh-first D2C brands and multi-channel retailers, consolidating social messaging, order tracking, and courier dispatch into one operational hub."
      ],
      problem: [
        "Online sellers in Bangladesh routinely process orders across Facebook/social inboxes, marketplaces, and multiple courier portals simultaneously. Context switching creates missed messages, duplicate orders, and fulfillment errors."
      ],
      architecture: {
        caption: "Sanitized hub-and-spoke commerce flow unifying channels into fulfillment.",
        diagramKey: "omnios",
        explanation:
          "Incoming conversations and orders from social and storefront channels are normalized by the Express.js server into a single order queue, displayed in the Next.js App Router workspace, and dispatched out to courier fulfillment adapters."
      },
      decisions: [
        {
          decision: "Full-stack TypeScript (Next.js + Express.js)",
          alternatives: "Mixed backend/frontend type systems",
          rationale:
            "Shared types across client and server reduce integration friction for order status transitions and webhook payloads."
        }
      ],
      implementation: [
        {
          area: "Client & Server Monorepo",
          details: [
            "Cleanly separated client (Next.js 14 App Router, Tailwind CSS) and server (Express.js) packages.",
            "Courier integration verification tests with Jest.",
            "Internal docs and third-party license notices maintained in repository."
          ]
        }
      ],
      challenges: [
        {
          challenge: "Representing inconsistent order states across social chats and courier APIs.",
          resolution:
            "Normalized external channel events into a single internal order lifecycle before handing them to fulfillment workflows."
        }
      ],
      statusNote:
        "Private repository in active development. Proprietary code and merchant data are excluded from public presentation."
    }
  },
  {
    slug: "bhara-koto",
    name: "Bhara Koto",
    shortDescription:
      "Public transit fare and route reference platform for commuters in Bangladesh, modeling bus, Metro Rail, and regional transit stages.",
    category: "Backend & Infrastructure",
    status: "Active Development",
    visibility: "Private",
    year: "2026",
    technologies: ["Python", "Django", "PostgreSQL", "Next.js"],
    featuredOnHome: false,
    hasCaseStudy: true,
    caseStudy: {
      overview: [
        "Bhara Koto ('How much is the fare?') is a civic software project built to make public transport fare references searchable and transparent for everyday commuters in Bangladesh."
      ],
      problem: [
        "Official transit fare charts are frequently distributed as static PDF circulars that are difficult to consult quickly on a phone during daily travel."
      ],
      architecture: {
        caption: "Sanitized transit stage modeling and cached fare lookup flow.",
        diagramKey: "bhara-koto",
        explanation:
          "Ordered route stops and fare matrices are stored in PostgreSQL. The backend calculates origin-destination fare stages, caches frequent pairs, and serves lightweight JSON responses to the mobile-first frontend."
      },
      decisions: [
        {
          decision: "Relational ordered stop sequences",
          alternatives: "Static flat PDF links",
          rationale:
            "Modeling routes as ordered sequences allows programmatic stage calculation and structured updates as official fares change."
        }
      ],
      implementation: [
        {
          area: "Backend & Data",
          details: [
            "Dedicated Backend, Frontend, data, and docs directories.",
            "Covers bus corridors and Dhaka Metro Rail fare staging data."
          ]
        }
      ],
      challenges: [
        {
          challenge: "Handling route variants and keeping mobile lookups lightweight.",
          resolution:
            "Separated base route definitions from ordered stop sequences and prioritized concise JSON responses."
        }
      ],
      statusNote:
        "Private repository in development. Public launch and open dataset publication are pending."
    }
  },
  {
    slug: "flight-deal-finder",
    name: "Flight Deal Finder",
    shortDescription:
      "Modular Python script that checks flight prices via SerpApi, caches responses, and sends WhatsApp alerts through Twilio when fares drop below a target price.",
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
      "Object-oriented desktop trivia application built with Tkinter and live questions fetched from the Open Trivia Database API.",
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
      "This engineering portfolio and case-study archive, redesigned around editorial typography, light-first layout, and technical SVG diagrams.",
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
      "Web scraping and form-filling automation pipeline built with Python, BeautifulSoup, and Selenium.",
    category: "Backend & Infrastructure",
    status: "Functional",
    visibility: "Public",
    year: "2026",
    technologies: ["Python", "Selenium", "BeautifulSoup"],
    featuredOnHome: false,
    hasCaseStudy: false,
    repoUrl: "https://github.com/dibyasarothidibya-lang/Data-Entry-Automation-Bot"
  },
  {
    slug: "primus",
    name: "Primus",
    shortDescription:
      "Exploratory concept for automated database reliability, backup verification, and consistency auditing.",
    category: "Backend & Infrastructure",
    status: "Architecture Concept",
    visibility: "Private",
    year: "2026",
    technologies: ["TypeScript", "PostgreSQL"],
    featuredOnHome: false,
    hasCaseStudy: false
  },
  {
    slug: "ashenfall",
    name: "Ashenfall: Echoes of the Forgotten Crown",
    shortDescription:
      "Independent 2D action-RPG prototype built in Unity and C#, exploring kinematic character controllers and state-machine enemy AI.",
    category: "Tools & Experiments",
    status: "Active Development",
    visibility: "Private",
    year: "2026",
    technologies: ["C#", "Unity", "Physics2D"],
    featuredOnHome: false,
    hasCaseStudy: false
  }
];

export const CAPABILITY_GROUPS = [
  {
    index: "01",
    title: "Languages",
    builtWith: ["Python", "TypeScript", "JavaScript", "SQL"],
    exploring: ["C# (Unity game loops)"]
  },
  {
    index: "02",
    title: "Backend Engineering",
    builtWith: ["Django & DRF", "FastAPI", "Flask", "Express.js", "REST API Design", "Auth & RBAC"],
    exploring: ["Async task orchestration", "Multi-tenant RLS patterns"]
  },
  {
    index: "03",
    title: "Frontend",
    builtWith: ["Next.js (App Router)", "React", "Tailwind CSS", "Responsive UI"],
    exploring: ["Editorial typography systems", "SVG technical diagramming"]
  },
  {
    index: "04",
    title: "Data & Infrastructure",
    builtWith: ["PostgreSQL", "Redis", "Docker Compose", "Firebase", "Git & GitHub Actions"],
    exploring: ["Database indexing internals", "Observability & rate limiting"]
  },
  {
    index: "05",
    title: "Applied AI",
    builtWith: ["Structured schema validation", "Retrieval-augmented lookups", "Document & OCR extraction"],
    exploring: ["Reliable evaluation harnesses", "Deterministic guardrails"]
  }
];

export const VERIFIED_CREDENTIALS = {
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
