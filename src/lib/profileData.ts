export interface ProfileInfo {
  name: string;
  title: string;
  headline: string;
  positioning: string;
  philosophy: string;
  philosophyDetail: string;
  location: string;
  email: string;
  verifiedDomains: string[];
  externalProfiles: {
    platform: string;
    label: string;
    url: string;
    username: string;
    verified: boolean;
  }[];
  summary: string;
  engineeringPrinciples: {
    title: string;
    statement: string;
    explanation: string;
  }[];
  technicalDisciplines: {
    category: string;
    proficiency: "Core Production" | "Solid Practical" | "Active Exploration";
    skills: string[];
    description: string;
  }[];
}

export const PROFILE_DATA: ProfileInfo = {
  name: "Dibya Sarothi",
  title: "Full-Stack AI Systems & Product Engineer",
  headline: "Engineering systems that solve real problems.",
  positioning: "Full-stack software engineer focused on reliable backend architecture, intelligent applications and production-ready digital products.",
  philosophy: "Evidence first. AI second.",
  philosophyDetail: "AI models are probabilistic reasoning engines, not deterministic source-of-truth arbiters. Production systems require deterministic database constraints, rigorous input/output validation, transactional integrity, and mathematical audits before any generative or predictive AI output is trusted.",
  location: "Bangladesh",
  email: "dibyasarothidibya@gmail.com",
  verifiedDomains: [
    "https://dibyasarothi.is-a.dev",
    "https://github.com/dibyasarothidibya-lang"
  ],
  externalProfiles: [
    {
      platform: "GitHub",
      label: "GitHub Organization & Code Repositories",
      url: "https://github.com/dibyasarothidibya-lang",
      username: "dibyasarothidibya-lang",
      verified: true
    },
    {
      platform: "LinkedIn",
      label: "Professional Network & Experience",
      url: "https://linkedin.com/in/dibyasarothidibya",
      username: "dibyasarothidibya",
      verified: true
    },
    {
      platform: "Email",
      label: "Direct Engineering Inquiries",
      url: "mailto:dibyasarothidibya@gmail.com",
      username: "dibyasarothidibya@gmail.com",
      verified: true
    }
  ],
  summary: "I am a product-minded software engineer who specializes in backend architecture, robust data validation pipelines, and intelligent full-stack applications. I bridge the gap between theoretical software concepts and production-grade products—independently taking systems from architectural blueprints through database modeling, API development, frontend implementation, and deployment.",
  engineeringPrinciples: [
    {
      title: "Evidence First, AI Second",
      statement: "Probabilistic models must never bypass deterministic validation boundaries.",
      explanation: "LLMs excel at translation, contextual summarization, and unstructured pattern recognition. However, core business rules, multi-tenant boundaries, and financial transactions must be governed by relational databases, schema-enforced validations, and mathematical invariants."
    },
    {
      title: "Architect for Real Constraints",
      statement: "Build for real networks, real memory limits, and real human operational friction.",
      explanation: "Whether optimizing mobile payload sizes for intermittent 3G networks in Bangladesh, enforcing sub-2ms cache hits in Redis, or eliminating garbage collection allocations in 60-FPS game loops, good engineering respects hardware and network realities."
    },
    {
      title: "Zero Incomplete Placeholders",
      statement: "Software is only finished when it works from database to user interface.",
      explanation: "I do not build shallow prototypes with hardcoded mockups or mock endpoints. Every system I present is engineered with working relational schemas, genuine authentication flows, end-to-end integration tests, and responsive, accessible interfaces."
    },
    {
      title: "Auditability and Observability",
      statement: "If a state mutation cannot be audited, the system cannot be trusted.",
      explanation: "From multi-tenant audit logs in ClientForge to consensus vote tracking in Bhara Koto, state changes must be recorded, timestamped, and verifiable across all tenant and organizational boundaries."
    }
  ],
  technicalDisciplines: [
    {
      category: "Backend & Systems Architecture",
      proficiency: "Core Production",
      skills: ["Python", "Django", "Django REST Framework", "PostgreSQL", "Redis", "Celery", "RESTful API Design", "Database Indexing & Normalization"],
      description: "Extensive experience designing multi-tenant relational schemas, thread-safe request middleware, atomic database transactions, and background task queues."
    },
    {
      category: "Frontend & Web Engineering",
      proficiency: "Core Production",
      skills: ["React", "Next.js (App Router)", "TypeScript", "Tailwind CSS", "HTML5 Canvas/Camera APIs", "State Management (Context/Zustand)", "Responsive Design"],
      description: "Building fast, accessible, and structured user interfaces with strict TypeScript typing, server-side rendering, and responsive editorial typography."
    },
    {
      category: "AI Integration & Data Validation",
      proficiency: "Core Production",
      skills: ["Pydantic", "Schema Validation", "Retrieval-Augmented Generation (RAG)", "OpenAI/Anthropic API", "Data Scraping (Selenium, BeautifulSoup)", "Trigram Fuzzy Search"],
      description: "Implementing deterministic guardrails around AI systems: schema validation, gated RAG pipelines, and automated input/output sanitization."
    },
    {
      category: "Game Development & Real-Time Loops",
      proficiency: "Solid Practical",
      skills: ["C#", "Unity 6", "Universal Render Pipeline (URP)", "Cinemachine", "Physics2D", "Finite State Machines (HFSM)", "Aseprite"],
      description: "Engineering responsive 2D combat controllers, frame-perfect input buffering, hierarchical boss behavior machines, and non-allocating physics routines."
    },
    {
      category: "DevOps & Infrastructure",
      proficiency: "Solid Practical",
      skills: ["Git / GitHub Actions", "Docker & Docker Compose", "Linux / Bash", "Caddy Server", "Stripe API & Webhooks", "Firebase Services"],
      description: "Containerizing services, orchestrating multi-container local environments, configuring automated CI/CD workflows, and managing cloud DNS."
    }
  ]
};
