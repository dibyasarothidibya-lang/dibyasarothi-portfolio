export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  tagline: string;
  category: "SaaS" | "Backend Systems" | "AI Applications" | "Full-Stack Applications" | "Game Development" | "Developer Tools";
  status: "Production Ready" | "Active Development" | "Architecture Validated" | "Beta Live";
  completionDate: string;
  featured: boolean;
  thumbnail: string;
  previewImages?: string[];
  githubUrl?: string;
  liveUrl?: string;
  summary: string;
  problem: string;
  whyItMatters: string;
  objectives: string[];
  systemArchitecture: string;
  architectureHighlights: {
    title: string;
    description: string;
  }[];
  backendImplementation: string[];
  frontendImplementation: string[];
  databaseDesign: {
    engine: string;
    details: string;
    models: string[];
  };
  authSecurity: {
    authModel: string;
    securityMeasures: string[];
  };
  aiIntegration?: {
    concept: string;
    validationPhilosophy: string;
    implementation: string;
  };
  technicalChallenges: {
    challenge: string;
    solution: string;
  }[];
  keyDecisions: {
    decision: string;
    rationale: string;
  }[];
  testingValidation: {
    testFrameworks: string[];
    verificationPoints: string[];
  };
  resultsLearned: string[];
  techStack: string[];
}

export const PROJECTS: Project[] = [
  {
    slug: "clientforge",
    title: "ClientForge",
    subtitle: "Enterprise B2B Multi-Tenant Client Operations & Billing Platform",
    tagline: "High-integrity multi-tenant backend architecture with deterministic role-based isolation, invoice math, and Stripe billing.",
    category: "SaaS",
    status: "Production Ready",
    completionDate: "October 2026",
    featured: true,
    thumbnail: "/images/projects/clientforge-logo.jpg",
    githubUrl: "https://github.com/dibyasarothidibya-lang/ClientForge",
    liveUrl: "https://clientforge.is-a.dev",
    summary: "ClientForge is an enterprise B2B multi-tenant client operations, project contracts, and billing platform designed for agencies and consultancies. Engineered around complete organization-level tenant boundary isolation, granular role-based access controls, and deterministic double-entry invoice accounting.",
    problem: "Most SaaS platforms for agencies suffer from leaky tenant data abstraction, brittle role enforcement, and non-deterministic business logic for sensitive operations like billing cycles and financial invoices. Ad-hoc authorization middleware often allows IDOR vulnerabilities across client boundaries.",
    whyItMatters: "In multi-tenant B2B environments, data crossover between organizations is catastrophic. Financial contracts and client invoicing require mathematical audit trails where floating-point errors, unverified tenant contexts, and unvalidated third-party webhooks are completely unacceptable.",
    objectives: [
      "Strict multi-tenant organization context enforced at the database query set level.",
      "Custom JWT authentication with organization-switching without re-authenticating.",
      "Deterministic billing engine with verifiable invoice and payment statement generation.",
      "Enterprise audit logging tracking every state mutation across tenant boundaries.",
      "Webhook-driven Stripe subscription lifecycles with idempotency guarantees."
    ],
    systemArchitecture: "ClientForge employs a decoupled architecture: an asynchronous-ready Django REST Framework backend serving clean RESTful APIs to an optimized Next.js frontend. Tenant identification is resolved via custom request middleware with thread-local context isolation, enforcing strict tenant scoping on every ORM query.",
    architectureHighlights: [
      {
        title: "Deterministic Multi-Tenancy",
        description: "Middleware extracts the tenant header, verifies active user membership and roles, and scopes the base QuerySet automatically, preventing cross-tenant leakage by design."
      },
      {
        title: "Double-Entry Invoicing Engine",
        description: "Billing calculations run as atomic database transactions with deterministic rounding, tax rates, and itemized billing lines before PDF receipt compilation."
      },
      {
        title: "Resilient Webhook Handlers",
        description: "Stripe billing webhooks execute within idempotent handlers, verifying cryptographic signatures and caching processed event IDs to prevent duplicate credits."
      }
    ],
    backendImplementation: [
      "Custom Django user model utilizing Email as the primary identifier with bcrypt password hashing.",
      "Dynamic tenant middleware injecting verified organization context into request lifecycle.",
      "Granular role-based permissions (SuperAdmin, OrgAdmin, Manager, Member, Contractor).",
      "Celery task queues backed by Redis for asynchronous email deliveries and invoice batch jobs.",
      "Comprehensive E2E integration test suite validating multi-tenant boundary compliance."
    ],
    frontendImplementation: [
      "Next.js App Router with TypeScript and modern server/client component boundaries.",
      "Dynamic organization context provider allowing instantaneous workspace switching.",
      "Interactive data grids with client-side sorting, pagination, and multi-field filtering.",
      "Accessible modal workflows for client project creation, invoice management, and Stripe billing.",
      "Lightweight SVG charting for revenue velocity and monthly contract metrics."
    ],
    databaseDesign: {
      engine: "PostgreSQL with connection pooling & Redis cache tier",
      details: "Normalized schema featuring strict foreign key cascade rules, unique compound indexes per tenant, and UUID primary keys for external-facing resources.",
      models: [
        "Organization & OrganizationMembership",
        "CustomUser & Department",
        "ClientAccount & ProjectContract",
        "InvoiceBatch & InvoiceLineItem",
        "AuditLog & WebhookEvent"
      ]
    },
    authSecurity: {
      authModel: "Stateless JWT with rotating refresh tokens and organization-scoped claims",
      securityMeasures: [
        "Cryptographic signature verification on incoming webhooks.",
        "Automatic tenant-level database query filtering.",
        "Strict CORS origin white-listing with secure cookie handling.",
        "Comprehensive audit logging for all critical data modifications."
      ]
    },
    technicalChallenges: [
      {
        challenge: "Preventing cross-tenant data leaks across nested foreign key relations.",
        solution: "Implemented an abstract TenantAwareModel with a custom ModelManager that injects request tenant context into all default querysets."
      },
      {
        challenge: "Handling concurrent invoice batch calculations without race conditions.",
        solution: "Utilized PostgreSQL row-level locks ('select_for_update') inside atomic transactions to ensure zero state mutation collisions."
      }
    ],
    keyDecisions: [
      {
        decision: "Single Database Multi-Tenancy with Tenant ID Column",
        rationale: "Provides superior operational simplicity, unified connection pooling, and simplified database backups compared to schema-per-tenant, while custom managers enforce strict data isolation."
      },
      {
        decision: "Stateless JWT with Active Membership Verification",
        rationale: "Ensures high throughput for API consumers while middleware still checks user active status and revocation against Redis in under 2ms."
      }
    ],
    testingValidation: {
      testFrameworks: ["Django TestCase", "Pytest", "Postman / Newman E2E Suite"],
      verificationPoints: [
        "E2E tenant boundary penetration test verifying Org A cannot read Org B entities via forged headers.",
        "Invoice math precision checks across varying tax brackets and currency decimals.",
        "JWT renewal, expiration, and multi-tenant claim validation."
      ]
    },
    resultsLearned: [
      "Deepened mastery in multi-tenant data isolation patterns in relational databases.",
      "Learned that financial logic must never rely on floating point operations; decimal precision and deterministic rounding are non-negotiable.",
      "Architected clean decoupling between business workflows and external payment services."
    ],
    techStack: ["Python", "Django", "Django REST Framework", "PostgreSQL", "Redis", "Celery", "Next.js", "TypeScript", "Tailwind CSS", "Stripe API"]
  },
  {
    slug: "mediguard",
    title: "MediGuard AI",
    subtitle: "Healthcare Data Validation & Medicine Verification Platform",
    tagline: "Evidence-first medicine verification combining deterministic pharmaceutical databases with verified AI guidance.",
    category: "AI Applications",
    status: "Production Ready",
    completionDate: "October 2026",
    featured: true,
    thumbnail: "/images/projects/mediguard-logo.png",
    previewImages: ["/images/projects/mediguard-ecosystem.png"],
    githubUrl: "https://github.com/dibyasarothidibya-lang/Mediguard-AI",
    liveUrl: "https://mediguard.dibyasarothi.is-a.dev",
    summary: "MediGuard AI is a healthcare intelligence platform built to combat counterfeit medicines and pharmaceutical misinformation in developing countries. Combining deterministic drug registries with contextual AI safety analysis, it enforces rigorous validation rules before presenting any health guidance to users.",
    problem: "Counterfeit and improperly dispensed pharmaceuticals cause catastrophic harm in developing regions like Bangladesh. Consumers often lack instant, verified access to generic drug equivalents, dosage precautions, manufacturer authentication, and contraindications. Furthermore, raw LLMs frequently hallucinate medical guidance.",
    whyItMatters: "Healthcare is a zero-margin-of-error domain. Generative AI cannot be trusted to invent dosages or medical claims. An evidence-first validation layer must gate and verify every AI generation against structured government-approved pharmaceutical formularies.",
    objectives: [
      "Establish a comprehensive, indexed database of verified generic and brand pharmaceuticals.",
      "Implement deterministic barcode/QR code verification matching national drug registers.",
      "Architect a gated RAG (Retrieval-Augmented Generation) pipeline where AI can only explain verified formulary facts.",
      "Provide accessible localized search supporting both Bengali and English brand naming.",
      "Offer offline-first emergency contact and first-aid reference information."
    ],
    systemArchitecture: "MediGuard AI uses a dual-engine architecture. The ground-truth tier comprises a structured PostgreSQL database containing validated drug generics, manufacturers, and interaction matrices. The intelligence tier utilizes an LLM strictly constrained via Pydantic output schemas, instructed to cite verified drug IDs and reject unvalidated user queries.",
    architectureHighlights: [
      {
        title: "Deterministic Validation Gateway",
        description: "Incoming queries are checked against normalized pharmaceutical dictionaries before reaching the AI model, eliminating hallucinated brand names."
      },
      {
        title: "Structured Schema Verification",
        description: "AI responses are parsed into strict Pydantic schemas; if validation fails or assertions are missing, the system falls back to raw clinical formulary data."
      },
      {
        title: "Localized Search Indexing",
        description: "Trigram indexing in PostgreSQL allows fuzzy searching across phonetic English and Bengali brand transliterations."
      }
    ],
    backendImplementation: [
      "Django REST backend managing structured drug inventories, generic equivalencies, and manufacturer verified batches.",
      "Pydantic-based schema validation layer intercepting LLM payloads for zero-hallucination guarantees.",
      "High-speed Redis cache for high-frequency generic lookups and common drug interaction queries.",
      "Custom authentication for medical professionals to submit batch counterfeit warnings.",
      "Automated database seeding pipeline parsing open pharmaceutical registries into relational schemas."
    ],
    frontendImplementation: [
      "Next.js application featuring an intuitive search-first mobile-responsive layout.",
      "Client-side QR and barcode scanner utilizing the HTML5 camera stream API.",
      "Structured medicine cards highlighting generic composition, manufacturer, indications, and warnings.",
      "Accessible visual indicators for prescription-only schedules versus over-the-counter medications.",
      "Multi-lingual interface designed for rapid accessibility under low-bandwidth networks."
    ],
    databaseDesign: {
      engine: "PostgreSQL with Trigram similarity and Full-Text Search",
      details: "Normalized database schema modeling the relationship between active generic molecules, commercial brands, dosages, and contraindications.",
      models: [
        "GenericMedicine & DrugClass",
        "BrandMedicine & Manufacturer",
        "DrugInteraction & DosageForm",
        "CounterfeitReport & VerificationAudit"
      ]
    },
    authSecurity: {
      authModel: "Role-based JWT authentication with rate-limiting on medical search endpoints",
      securityMeasures: [
        "Strict rate-limiting preventing automated scraping of medical registries.",
        "Input sanitization protecting against SQL injection and prompt injection.",
        "Zero storage of personal user health histories without explicit client-side encryption."
      ]
    },
    aiIntegration: {
      concept: "Evidence First, AI Second.",
      validationPhilosophy: "The AI is treated as an explanatory engine, not a diagnostic authority. All clinical attributes (contraindications, dosage rules, generic equivalents) originate from deterministic database tables. The AI translates these verified attributes into accessible, plain-language patient summaries.",
      implementation: "RAG pipeline with deterministic Pydantic schema validation. If the LLM generates a claim unsupported by the retrieved database entity, the output is discarded and the raw clinical data sheet is rendered directly."
    },
    technicalChallenges: [
      {
        challenge: "Handling inconsistent spelling and phonetic brand queries from users.",
        solution: "Configured PostgreSQL pg_trgm extension with custom similarity thresholds, indexing both phonetic pronunciation tokens and official generic names."
      },
      {
        challenge: "Preventing dangerous prompt injections asking for illegal prescription dosage calculations.",
        solution: "Implemented an input classifier and hard system prompts paired with deterministic Pydantic output validation that automatically rejects unsafe prompts."
      }
    ],
    keyDecisions: [
      {
        decision: "Relational Database as Primary Truth Source",
        rationale: "Vector embeddings alone are prone to semantic drift; exact generic matching requires relational integrity and exact foreign keys."
      },
      {
        decision: "Zero-Trust Schema Enforcing on AI Outputs",
        rationale: "Direct string generation from LLMs is unsafe for healthcare; structured JSON schemas ensure every output attribute is validated."
      }
    ],
    testingValidation: {
      testFrameworks: ["Pytest", "Django Test Suite", "Vitest"],
      verificationPoints: [
        "Accuracy benchmark across 500+ generic pharmaceutical names.",
        "Zero-tolerance hallucination tests where fictitious brand names must return 'Not Found'.",
        "End-to-end QR code payload validation test suite."
      ]
    },
    resultsLearned: [
      "Proved that combining deterministic relational verification with constrained AI yields exponentially safer products than standalone AI chatbots.",
      "Mastered PostgreSQL full-text search and phonetic string matching techniques.",
      "Learned to architect software around societal trust and human safety."
    ],
    techStack: ["Python", "Django", "PostgreSQL", "Next.js", "TypeScript", "Pydantic", "Redis", "OpenAI / Anthropic API", "Tailwind CSS"]
  },
  {
    slug: "bhara-koto",
    title: "Bhara Koto",
    subtitle: "Crowdsourced Public Transit Fare & Route Reference Platform",
    tagline: "Empowering everyday commuters across Bangladesh with transparent, verified public transit fare references.",
    category: "Full-Stack Applications",
    status: "Beta Live",
    completionDate: "October 2026",
    featured: true,
    thumbnail: "/images/projects/bhara-koto-logo.png",
    previewImages: ["/images/projects/bhara-koto-metro.jpg"],
    githubUrl: "https://github.com/dibyasarothidibya-lang/Bhara-Koto",
    summary: "Bhara Koto ('How much is the fare?') is an open civic tech platform created to resolve the rampant lack of fare transparency across Bangladesh's public transportation network. Commuters can look up government-approved and crowdsourced fares for buses, Metro Rail, CNGs, and local transport, backed by a community consensus verification pipeline.",
    problem: "Millions of commuters across Dhaka and regional corridors experience daily disputes and overcharging due to unannounced fare hikes and lack of accessible fare charts. Official fare guidelines are published as fragmented PDF circulars that are impossible to search on a mobile phone during a transit commute.",
    whyItMatters: "Fare transparency directly protects daily wage earners, students, and urban commuters from predatory pricing. Public transport is essential infrastructure; civic tools must be lightweight, instant, and work on spotty 3G/4G cellular connections.",
    objectives: [
      "Digitize and normalize official transit fare circulars across bus routes, Metro Rail, and regional trains.",
      "Build a crowdsourced contribution workflow with moderation checks to capture local route pricing.",
      "Provide an instant route lookup requiring minimal bandwidth and under 100ms response times.",
      "Deliver a localized mobile-first interface optimized for Bangla-speaking commuters.",
      "Integrate interactive transit maps showing bus stop sequences and fare stages."
    ],
    systemArchitecture: "The platform couples a high-performance Django REST API with a reactive Next.js client. Transit stops and corridors are modeled as directed graphs in PostgreSQL, allowing fast stage calculation and distance-based fare approximations. Redis caches popular commuter routes.",
    architectureHighlights: [
      {
        title: "Graph-Based Transit Staging",
        description: "Routes are represented as ordered sequence nodes, calculating base fare, per-kilometer rates, and minimum allowable pricing."
      },
      {
        title: "Consensus-Driven Community Approvals",
        description: "Crowdsourced fare updates undergo an automated consensus verification engine before human moderator approval."
      },
      {
        title: "Sub-50ms Cached Route Lookup",
        description: "Frequently queried origin-destination pairs are cached in Redis with pre-calculated fare bands."
      }
    ],
    backendImplementation: [
      "Django REST Framework endpoints for route discovery, stage calculating, and fare querying.",
      "Community contribution pipeline with IP-based rate limiting and reputation weighting.",
      "Admin moderation dashboard for verifying community submissions against official transport circulars.",
      "Automated database benchmark suite measuring query latency under synthetic commuter load.",
      "Geo-coordinate spatial data indexing for locating nearby bus stops."
    ],
    frontendImplementation: [
      "Next.js App Router with instantaneous client-side stop filtering.",
      "MapLibre GL / OpenStreetMap integration for visual route previews without expensive proprietary map APIs.",
      "Tailwind CSS mobile-first responsive layout with tactile touch targets.",
      "Bilingual support (Bangla & English) with zero performance overhead.",
      "Progressive offline caching of recent fare lookups in browser LocalStorage."
    ],
    databaseDesign: {
      engine: "PostgreSQL with spatial indexing",
      details: "Relational transit models connecting transit lines, route variants, ordered stops, and fare matrices.",
      models: [
        "TransitMode (Bus, Metro, Train, CNG, Leguna)",
        "TransitRoute & RouteVariant",
        "TransitStop & RouteStopSequence",
        "FareMatrix & FareContribution",
        "UserModerationVote & TransitCircular"
      ]
    },
    authSecurity: {
      authModel: "Token-based contributor authentication with anonymous read access",
      securityMeasures: [
        "Anti-spam bot protection and IP throttling on fare contribution submissions.",
        "Role-based moderation permissions for transit community leads.",
        "Rigorous input validation preventing erroneous fare outlier entries."
      ]
    },
    technicalChallenges: [
      {
        challenge: "Handling complex bus route variations where routes diverge based on time of day.",
        solution: "Structured routes with sub-variants and conditional stop sequences in the relational schema."
      },
      {
        challenge: "Maintaining high availability during peak morning/evening rush hours on modest server resources.",
        solution: "Implemented aggressive Redis caching for top 200 route pairs and optimized PostgreSQL compound indexes on (origin_stop_id, destination_stop_id)."
      }
    ],
    keyDecisions: [
      {
        decision: "OpenStreetMap & MapLibre over Google Maps API",
        rationale: "Eliminates prohibitive API billing risks while preserving complete data sovereignty and fast vector tile rendering."
      },
      {
        decision: "Two-Tier Verification (Consensus + Moderator)",
        rationale: "Prevents rogue contributors from corrupting fare data while keeping the platform responsive to real-world price changes."
      }
    ],
    testingValidation: {
      testFrameworks: ["Pytest", "Django Test Suite", "Vitest"],
      verificationPoints: [
        "Benchmark load tests simulating 1,000 concurrent commuter route queries.",
        "Mathematical verification of Dhaka Metro Rail fare formula versus stage stops.",
        "Cross-browser mobile compatibility verification."
      ]
    },
    resultsLearned: [
      "Learned how graph-like data structures can be effectively modeled in relational schemas.",
      "Gained deep empathy for low-bandwidth mobile optimization for developing markets.",
      "Validated the civic impact of engineering transparent public information tools."
    ],
    techStack: ["Python", "Django", "PostgreSQL", "Next.js", "TypeScript", "Tailwind CSS", "MapLibre GL", "Redis"]
  },
  {
    slug: "ashenfall",
    title: "Ashenfall: Echoes of the Forgotten Crown",
    subtitle: "2D Atmospheric Action-RPG & Metroidvania Game",
    tagline: "Crafting precise combat mechanics, deterministic state machines, and atmospheric world systems in Unity and C#.",
    category: "Game Development",
    status: "Active Development",
    completionDate: "In Development (2026)",
    featured: true,
    thumbnail: "/images/projects/ashenfall-boss.png",
    previewImages: ["/images/projects/ashenfall-gameplay.png"],
    githubUrl: "https://github.com/dibyasarothidibya-lang/ASHENFALL-Echoes-of-the-Forgotten-Crown",
    summary: "Ashenfall: Echoes of the Forgotten Crown is an independent 2D atmospheric action-adventure and Metroidvania game built in Unity and C#. Drawing inspiration from Hollow Knight and dark fantasy classics, it features responsive combat mechanics, interconnected level design, hierarchical boss state machines, and rich hand-animated sprites.",
    problem: "Developing responsive 2D action games requires frame-perfect physics, precise input buffering, and clean decoupled game architecture. Many indie games suffer from physics jitter, input delay, and brittle combat state transitions that break under complex boss encounters.",
    whyItMatters: "Game architecture is one of the most demanding disciplines in software engineering: it requires managing real-time loops, deterministic physics collisions at 60+ FPS, memory allocation discipline to prevent garbage collection spikes, and modular AI behavior trees.",
    objectives: [
      "Engineer a custom 2D character controller with responsive input buffering and coyote time.",
      "Develop a hierarchical finite state machine (HFSM) governing multi-phase boss encounters.",
      "Implement a modular combat system with poise, hit-stop, camera shake, and directional slashes.",
      "Create an atmospheric lighting and particle pipeline utilizing Unity's Universal Render Pipeline (URP).",
      "Build a scalable save/load system serializing game world state and character progression."
    ],
    systemArchitecture: "Built using Unity's Universal Render Pipeline (URP) with a modular C# architecture. Core gameplay follows component-based design patterns, decoupling input management, physics resolution, visual feedback, and combat logic into dedicated subsystems.",
    architectureHighlights: [
      {
        title: "Hierarchical Boss State Machines",
        description: "Boss AI is driven by decoupled state machines managing telegraphing, attack execution, cooldown recovery, and phase transitions."
      },
      {
        title: "Deterministic Combat Resolution",
        description: "Hitbox and hurtbox queries utilize non-allocating 2D physics casts to prevent memory fragmentation and GC pauses."
      },
      {
        title: "Juice & Polish Subsystems",
        description: "Centralized combat feedback manager synchronizes micro-freeze frames (hit-stop), camera impulses, and particle impacts."
      }
    ],
    backendImplementation: [
      "Custom C# PlayerController with kinematic physics calculations and slope handling.",
      "State Machine Pattern implemented for player states: Idle, Run, Jump, Fall, Dash, Attack, Hurt, Dead.",
      "Non-allocating Physics2D queries (Physics2D.OverlapBoxNonAlloc) for high-performance collision detection.",
      "ScriptableObject architecture for weapon stats, enemy definitions, and audio event configurations.",
      "Custom batch build scripts and automated asset validation pipelines."
    ],
    frontendImplementation: [
      "Custom 2D pixel-perfect and atmospheric lighting shaders in URP.",
      "Sprite animation state blending with synchronized sound effects and particle triggers.",
      "Dynamic camera system utilizing Cinemachine with framing transposer and impulse noise.",
      "Diegetic HUD displaying health, soul energy, and acquired abilities.",
      "Interactive dialogue and lore delivery system with character portrait styling."
    ],
    databaseDesign: {
      engine: "Binary / JSON Serialized Save State System",
      details: "Persistent world state manager serializing player stats, unlocked checkpoints, defeated bosses, and inventory flags.",
      models: [
        "PlayerData (Health, Upgrades, Currency, Relics)",
        "WorldState (Discovered Rooms, Opened Shortcuts, Boss Defeat Flags)",
        "SettingsData (Keybindings, Audio Mix Levels, Video Settings)"
      ]
    },
    authSecurity: {
      authModel: "Offline Local Save System with File Checksum Verification",
      securityMeasures: [
        "Save file integrity hash checks preventing corrupted save states.",
        "Graceful fallback to backup save files in case of sudden application termination."
      ]
    },
    technicalChallenges: [
      {
        challenge: "Preventing floating-point physics jitter on moving platforms.",
        solution: "Switched to custom FixedUpdate kinematic velocity accumulation and manual contact normal verification."
      },
      {
        challenge: "Eliminating garbage collection spikes during high-intensity boss encounters with dozens of projectiles.",
        solution: "Engineered generic object pools for particle effects, audio sources, and projectile instances."
      }
    ],
    keyDecisions: [
      {
        decision: "ScriptableObjects for Combat Data Configuration",
        rationale: "Allows fine-tuning attack damages, knockback vectors, and frame delays directly in the inspector without touching core logic code."
      },
      {
        decision: "Kinematic Controller over Rigidbody Dynamic Physics",
        rationale: "Standard dynamic physics introduce uncontrollable floatiness; kinematic control provides the snappy, responsive feel essential for competitive action platformers."
      }
    ],
    testingValidation: {
      testFrameworks: ["Unity Test Framework (NUnit)", "Automated Playmode Physics Tests"],
      verificationPoints: [
        "Frame-rate stability benchmark: Consistent 60+ FPS on mid-range hardware.",
        "Input buffer accuracy: Verification that jump/dash buffers trigger reliably within 100ms prior to landing.",
        "Memory profiling: Zero heap allocations during sustained combat loops."
      ]
    },
    resultsLearned: [
      "Gained comprehensive understanding of real-time state machines, game loops, and frame timing.",
      "Deepened expertise in C# memory management, avoiding boxing allocations and optimizing hot code paths.",
      "Bridged technical engineering with aesthetic craft: animation timing, visual audio feedback, and level pacing."
    ],
    techStack: ["C#", "Unity 6", "Universal Render Pipeline (URP)", "Cinemachine", "Aseprite", "Physics2D", "NUnit"]
  },
  {
    slug: "primus",
    title: "Primus",
    subtitle: "Enterprise Data Reliability, Integrity & Recovery Platform",
    tagline: "Fault-tolerant disaster recovery architecture with distributed replication and state reconciliation.",
    category: "Backend Systems",
    status: "Architecture Validated",
    completionDate: "September 2026",
    featured: false,
    thumbnail: "/images/projects/clientforge-logo.jpg",
    githubUrl: "https://github.com/dibyasarothidibya-lang/Primus",
    summary: "Primus is a specialized backend data reliability platform engineered to monitor, validate, and restore critical operational datasets across distributed databases. Focused on data verification invariants, automated consistency audits, and zero-data-loss recovery workflows.",
    problem: "Modern microservices frequently suffer from silent data drift, split-brain write anomalies, and unverified backups that fail when disaster strikes.",
    whyItMatters: "Backups that are not automatically validated are simply theoretical. Enterprise systems require continuous integrity auditing and verified restore simulations.",
    objectives: [
      "Continuous automated database snapshot verification.",
      "Merkle tree-based data reconciliation across distributed replicas.",
      "Zero-downtime recovery playbook automation."
    ],
    systemArchitecture: "Microservice orchestrator written in Python and TypeScript, leveraging transactional log inspection and cryptographic hash chains to prove state synchronization.",
    architectureHighlights: [
      {
        title: "Cryptographic Hash Audit",
        description: "Computes periodic chunk hashes across table partitions to detect bit-rot and out-of-order writes."
      }
    ],
    backendImplementation: [
      "Automated snapshot inspector evaluating PostgreSQL WAL (Write-Ahead Logs).",
      "Asynchronous recovery simulation workers validating target restores in isolated sandboxes.",
      "Alert notification dispatchers with multi-channel escalation rules."
    ],
    frontendImplementation: [
      "Operational health dashboard displaying data replication lag and restore audit histories."
    ],
    databaseDesign: {
      engine: "PostgreSQL & TimescaleDB",
      details: "Audit-first time-series schema recording backup verification benchmarks and integrity snapshots.",
      models: ["ReplicaNode", "IntegrityBenchmark", "DisasterRecoverySimulation", "AuditAnomaly"]
    },
    authSecurity: {
      authModel: "mTLS service-to-service authentication and audited API keys",
      securityMeasures: ["End-to-end encryption for backup metadata and strict role separation."]
    },
    technicalChallenges: [
      {
        challenge: "Auditing multi-gigabyte databases without degrading live transactional performance.",
        solution: "Read from read-replicas using chunked parallel index scans during off-peak windows."
      }
    ],
    keyDecisions: [
      {
        decision: "Read-Replica State Auditing",
        rationale: "Guarantees primary database throughput is unaffected while executing rigorous integrity audits."
      }
    ],
    testingValidation: {
      testFrameworks: ["Pytest", "Docker Compose Chaos Suite"],
      verificationPoints: ["Simulated split-brain network partition recovery tests."]
    },
    resultsLearned: [
      "Mastered low-level database replication dynamics and recovery time objectives (RTO/RPO)."
    ],
    techStack: ["Python", "TypeScript", "PostgreSQL", "Docker", "Redis", "Bash"]
  },
  {
    slug: "automation-suite",
    title: "Autonomous Web & Data Scraping Suite",
    subtitle: "High-Throughput Selenium & Python Workflow Automation",
    tagline: "Industrial-grade web automation pipelines handling dynamic SPAs, authentication states, and tabular synchronization.",
    category: "Developer Tools",
    status: "Production Ready",
    completionDate: "August 2026",
    featured: false,
    thumbnail: "/images/projects/mediguard-logo.png",
    githubUrl: "https://github.com/dibyasarothidibya-lang/Data-Entry-Automation-Bot",
    summary: "A suite of resilient data ingestion and browser automation tools built with Python, Selenium, and BeautifulSoup. Engineered to bypass brittle layout changes, handle dynamic infinite-scroll interfaces, and reliably synchronize parsed data into structured relational tables and Google Sheets.",
    problem: "Ad-hoc web scraping scripts break frequently due to asynchronous DOM updates, aggressive rate limits, and fragile CSS selectors.",
    whyItMatters: "Automated business operations demand reliable data ingestion pipelines that log anomalies, retry gracefully, and validate extracted data types.",
    objectives: [
      "Build resilient selectors with multi-attribute fallbacks.",
      "Implement exponential backoff and randomized human-like delays.",
      "Automate data entry into Google Forms, Sheets, and SQL backends."
    ],
    systemArchitecture: "Modular Python pipeline with decoupled extraction, validation, and storage layers.",
    architectureHighlights: [
      {
        title: "Self-Healing Selector Logic",
        description: "Uses semantic DOM proximity searches when primary class selectors undergo obfuscation."
      }
    ],
    backendImplementation: [
      "Selenium WebDriver orchestrator with headless execution configurations.",
      "BeautifulSoup parsing pipelines with schema-level data type coercion.",
      "Google Sheets API v4 integration with OAuth2 client credential rotation."
    ],
    frontendImplementation: ["CLI status visualizer and lightweight logging dashboard."],
    databaseDesign: {
      engine: "SQLite / Google Sheets API",
      details: "Normalized extraction records with deduplication hashes.",
      models: ["ListingRecord", "ScrapeSessionLog", "SyncAudit"]
    },
    authSecurity: {
      authModel: "Encrypted environment secrets and OAuth2 token refresh",
      securityMeasures: ["Zero hard-coded credentials and safe proxy rotation."]
    },
    technicalChallenges: [
      {
        challenge: "Handling infinite scroll lists that dynamically remove off-screen DOM nodes.",
        solution: "Implemented incremental scroll-and-capture loops with memory deduplication sets."
      }
    ],
    keyDecisions: [
      {
        decision: "Pydantic Schemas for Extracted Records",
        rationale: "Guarantees no malformed or truncated fields reach downstream database sinks."
      }
    ],
    testingValidation: {
      testFrameworks: ["Pytest", "Mock Server"],
      verificationPoints: ["Synthetic test page scrapers testing pagination edge cases."]
    },
    resultsLearned: [
      "Mastered asynchronous DOM mechanics, headless browser performance, and resilient data sanitization."
    ],
    techStack: ["Python", "Selenium", "BeautifulSoup4", "Google APIs", "Pydantic"]
  }
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
