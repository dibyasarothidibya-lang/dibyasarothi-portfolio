export interface ResearchArticle {
  slug: string;
  title: string;
  subtitle: string;
  topic: "AI Systems" | "Backend Systems" | "Data Integrity" | "Software Architecture";
  date: string;
  readTime: string;
  abstract: string;
  content: {
    sectionTitle: string;
    body: string[];
    codeSnippet?: {
      language: string;
      code: string;
      caption: string;
    };
  }[];
  conclusions: string[];
  references: string[];
  relatedProjects: {
    title: string;
    slug: string;
  }[];
}

export const RESEARCH_ARTICLES: ResearchArticle[] = [
  {
    slug: "evidence-first-ai-architecture",
    title: "Evidence First, AI Second: Enforcing Deterministic Invariants in LLM Applications",
    subtitle: "Why production AI applications must treat language models as explanatory layers rather than authoritative data stores.",
    topic: "AI Systems",
    date: "October 2026",
    readTime: "7 min read",
    abstract: "Large Language Models operate through next-token probabilistic distributions. While this allows exceptional linguistic synthesis, it is intrinsically ill-suited for deterministic business rules, mathematical precision, and safety-critical domains. This paper examines the architectural pattern of placing relational database assertions and strict schema validators in front of, and behind, LLM invocations.",
    content: [
      {
        sectionTitle: "The Vulnerability of Raw Probabilistic Generation",
        body: [
          "When developers wire an LLM directly to a frontend or an autonomous agent loop, they introduce a fundamental architectural flaw: non-deterministic output spaces. In software engineering, an invariant is a condition that can rely on never changing. Financial accounting, authorization boundaries, and medical safety cannot tolerate probabilistic deviations where a calculation is correct 98% of the time.",
          "In domains such as pharmaceutical verification (explored in our MediGuard AI platform), a 2% hallucination rate is a critical safety failure. An evidence-first architecture treats the generative model not as the brain that knows facts, but as an interpreter that renders verified facts into human language."
        ]
      },
      {
        sectionTitle: "The Gated Retrieval & Schema Pipeline",
        body: [
          "To enforce deterministic guarantees, the system is partitioned into three discrete layers: 1) The Authoritative Ground Truth Store (relational database with ACID guarantees), 2) The Strict Constraint Interface (Pydantic / Zod schema validation), and 3) The Translation Layer (the LLM).",
          "The user's query is never sent directly to the model with an open question like 'What is the dosage of this medicine?'. Instead, the system parses the entity ID deterministically, executes a relational database lookup, and passes the retrieved verified record as read-only context with a strict JSON schema enforcement."
        ],
        codeSnippet: {
          language: "python",
          caption: "Deterministic validation gateway pattern in Python / Pydantic",
          code: `class VerifiedMedicineGuidance(BaseModel):
    generic_name: str
    verified_brand_id: UUID
    contraindications: list[str]
    is_prescription_only: bool
    plain_language_explanation: str

    @field_validator("verified_brand_id")
    def match_database_id(cls, v, values):
        if not MedicineRegistry.objects.filter(id=v).exists():
            raise ValueError("Model hallucinated an unverified pharmaceutical entity.")
        return v`
        }
      },
      {
        sectionTitle: "Fail-Safe Fallbacks and Zero-Trust Guardrails",
        body: [
          "If the LLM fails schema parsing or introduces unverified claims, the system triggers a fail-safe fallback: it rejects the generated text entirely and renders the authoritative, structured datasheet directly from the relational database.",
          "This architecture guarantees that the user never sees an unverified assertion, providing mathematical confidence even when the underlying language model hallucinates."
        ]
      }
    ],
    conclusions: [
      "Generative AI should be positioned at the periphery of software architecture, translating structured truth into accessible human communication.",
      "Deterministic data stores and validation schemas must gate every inbound query and outbound assertion.",
      "Fail-safe fallbacks to structured relational records eliminate the risk of catastrophic hallucination in critical domains."
    ],
    references: [
      "Shannon, C. E. (1948). A Mathematical Theory of Communication.",
      "Gao, Y. et al. (2024). Retrieval-Augmented Generation for Large Language Models: A Survey.",
      "MediGuard AI Architectural Whitepaper (Dibya Sarothi, 2026)."
    ],
    relatedProjects: [
      { title: "MediGuard AI", slug: "mediguard" },
      { title: "ClientForge", slug: "clientforge" }
    ]
  },
  {
    slug: "multi-tenant-data-isolation-django",
    title: "Deterministic Multi-Tenant Boundary Isolation in Relational SaaS Backends",
    subtitle: "Analyzing query-level tenant scoping, thread-local context isolation, and IDOR prevention in high-throughput Django systems.",
    topic: "Backend Systems",
    date: "September 2026",
    readTime: "8 min read",
    abstract: "Multi-tenant B2B architectures must guarantee that tenant data remains entirely segregated under concurrent request loads. This article analyzes the trade-offs between schema-per-tenant and shared-schema row-level tenant filtering, detailing how custom Django QuerySet managers and thread-local middleware eliminate cross-tenant leakage by design.",
    content: [
      {
        sectionTitle: "The Problem with Ad-Hoc Authorization Checks",
        body: [
          "In many web applications, tenant isolation is implemented haphazardly at the controller or view level: developers manually write 'Organization.objects.filter(org=request.user.org)'. A single missed filter parameter on a nested detail route instantly produces an Insecure Direct Object Reference (IDOR), allowing User A to inspect User B's private invoices.",
          "To achieve true enterprise compliance, tenant filtering must be structural and automatic, occurring below the application developer's conscious line of sight."
        ]
      },
      {
        sectionTitle: "Thread-Safe Tenant Middleware & Custom Managers",
        body: [
          "In ClientForge, we implemented a decoupled TenantContextManager utilizing Python's 'contextvars' (ensuring thread and asynchronous task safety). Middleware extracts the tenant identifier from the cryptographic JWT claims or request headers, validates active membership, and sets the context.",
          "Every tenant-aware database model inherits from an abstract base class whose default manager injects the current tenant ID into every ORM query automatically."
        ],
        codeSnippet: {
          language: "python",
          caption: "Abstract TenantAwareModel with automatic QuerySet scoping",
          code: `class TenantQuerySet(models.QuerySet):
    def for_tenant(self, tenant):
        return self.filter(organization=tenant)

class TenantManager(models.Manager):
    def get_queryset(self):
        qs = super().get_queryset()
        tenant = get_current_tenant()
        if tenant:
            return qs.filter(organization=tenant)
        return qs`
        }
      },
      {
        sectionTitle: "Concurrent Race Conditions and Transaction Isolation",
        body: [
          "When processing financial batches or organizational seat allocations, parallel requests can cause race conditions. Shared schemas must leverage row-level locking ('SELECT FOR UPDATE') within atomic transactions to prevent double-spending or seat over-allocation across tenant accounts."
        ]
      }
    ],
    conclusions: [
      "Multi-tenant isolation must be enforced at the ORM/database layer, never entrusted to ad-hoc view filters.",
      "Python contextvars provide reliable thread-safe and async-safe tenant context injection across the request lifecycle.",
      "Compound unique indexes including tenant_id are essential for preserving relational integrity across organizations."
    ],
    references: [
      "Fowler, M. (2002). Patterns of Enterprise Application Architecture.",
      "PostgreSQL Global Development Group (2025). Row Security Policies Documentation.",
      "ClientForge Backend Architecture Case Study (Dibya Sarothi, 2026)."
    ],
    relatedProjects: [
      { title: "ClientForge", slug: "clientforge" },
      { title: "Primus", slug: "primus" }
    ]
  },
  {
    slug: "deterministic-game-state-machines",
    title: "Engineering Deterministic Hierarchical State Machines for 2D Combat Loops",
    subtitle: "Managing input buffering, physics ticks, and zero-allocation combat states in Unity C#.",
    topic: "Software Architecture",
    date: "August 2026",
    readTime: "6 min read",
    abstract: "Action games live or die by the responsiveness of their combat loops. This technical paper documents the architectural patterns developed during the creation of Ashenfall, demonstrating how Hierarchical Finite State Machines (HFSM) and non-allocating 2D physics casts eliminate frame drops and input latency.",
    content: [
      {
        sectionTitle: "The Trap of Giant Switch Statements in Game Loops",
        body: [
          "Beginner game architectures often attempt to manage player and boss logic using monolithic switch-case statements or boolean flags inside 'Update()'. As attack phases, parry frames, coyote time, and hit-stop are introduced, state explosion occurs, resulting in untestable code and erratic bugs.",
          "By decomposing characters into discrete, hierarchical state objects, each state encapsulates its own entry, physics tick, animation trigger, and exit transitions."
        ]
      },
      {
        sectionTitle: "Zero-Allocation Physics Casts",
        body: [
          "In high-speed combat with dozens of slashes and projectiles, standard Unity queries like 'Physics2D.OverlapCircleAll' allocate temporary array buffers on the managed C# heap on every single frame. This triggers frequent Garbage Collector (GC) collections, resulting in micro-stutters that ruin the player's timing.",
          "By employing pre-allocated array buffers with 'Physics2D.OverlapBoxNonAlloc', combat queries execute with exactly zero heap allocation, maintaining smooth 60+ FPS performance even on low-end hardware."
        ]
      }
    ],
    conclusions: [
      "Hierarchical state machines isolate complex combat logic into testable, modular components.",
      "Zero-allocation memory discipline in real-time loops is critical for eliminating frame-time spikes.",
      "Kinematic input integration with input buffering provides tactile, fair gameplay feel."
    ],
    references: [
      "Nystrom, R. (2014). Game Programming Patterns: State.",
      "Unity Technologies (2025). Universal Render Pipeline & Memory Profiling Guidelines."
    ],
    relatedProjects: [
      { title: "Ashenfall", slug: "ashenfall" }
    ]
  }
];

export function getArticleBySlug(slug: string): ResearchArticle | undefined {
  return RESEARCH_ARTICLES.find((a) => a.slug === slug);
}
