export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  type: "Independent Product Engineering" | "Freelance Software Engineering" | "Open Source & Civic Tech" | "Academic Leadership";
  period: string;
  location: string;
  summary: string;
  responsibilities: string[];
  deliverables: string[];
  technologies: string[];
  verificationLink?: string;
  verificationLabel?: string;
}

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: "clientforge-engineering",
    role: "Lead Systems Architect & Full-Stack Engineer",
    organization: "ClientForge Platform",
    type: "Independent Product Engineering",
    period: "2026 - Present",
    location: "Independent / Remote",
    summary: "Architected and delivered an enterprise-grade multi-tenant B2B client operations, project contracts, and billing SaaS platform from ground zero to production deployment.",
    responsibilities: [
      "Engineered thread-safe Django request middleware to enforce strict tenant boundary isolation across all relational query sets.",
      "Designed and coded a double-entry invoice accounting engine with automated tax calculation, line-item modeling, and PDF generation.",
      "Built resilient Stripe billing webhook handlers with cryptographic signature validation and idempotent retry mechanics.",
      "Developed a Next.js App Router client featuring role-based dashboards, modal workspace onboarding, and client contract management."
    ],
    deliverables: [
      "Production-ready Django backend repository with 100% tenant boundary test coverage.",
      "Next.js multi-tenant agency dashboard with dynamic organization switching.",
      "Complete API documentation and architecture case study."
    ],
    technologies: ["Python", "Django", "Django REST Framework", "PostgreSQL", "Redis", "Celery", "Next.js", "TypeScript", "Stripe API"],
    verificationLink: "/projects/clientforge/",
    verificationLabel: "View ClientForge Case Study"
  },
  {
    id: "mediguard-engineering",
    role: "Founder & Lead Software Engineer",
    organization: "MediGuard AI Initiative",
    type: "Independent Product Engineering",
    period: "2026 - Present",
    location: "Bangladesh / Remote",
    summary: "Created an evidence-first digital health platform that verifies pharmaceutical safety, combats counterfeit medicines, and delivers constrained AI medical guidance.",
    responsibilities: [
      "Built relational schemas modeling pharmaceutical generics, brand names, manufacturers, and contraindications.",
      "Implemented a deterministic Pydantic schema validation layer that intercepts and validates all LLM outputs before client presentation.",
      "Engineered responsive camera-based QR/barcode scanning in Next.js to match physical packaging against national drug databases.",
      "Integrated PostgreSQL pg_trgm fuzzy search to handle bilingual phonetic drug queries in English and Bengali."
    ],
    deliverables: [
      "Functional medicine verification engine and mobile web client.",
      "Curated open pharmaceutical dataset normalized into relational PostgreSQL tables.",
      "Zero-hallucination RAG architecture documentation."
    ],
    technologies: ["Python", "Django", "PostgreSQL", "Next.js", "TypeScript", "Pydantic", "Tailwind CSS", "Redis"],
    verificationLink: "/projects/mediguard/",
    verificationLabel: "View MediGuard Case Study"
  },
  {
    id: "bhara-koto-civic",
    role: "Full-Stack Engineer & Civic Tech Lead",
    organization: "Bhara Koto Project",
    type: "Open Source & Civic Tech",
    period: "2026",
    location: "Dhaka, Bangladesh",
    summary: "Spearheaded the design and development of an open-access public transit fare directory and route reference application for Bangladesh commuters.",
    responsibilities: [
      "Modeled directed-graph transit stages and pricing matrices for buses, Dhaka Metro Rail, trains, and regional transport.",
      "Built crowdsourced contribution pipelines with automated consensus scoring to eliminate malicious fare vandalism.",
      "Integrated MapLibre GL and OpenStreetMap vector tiles to deliver fast route visualizers without recurring API costs.",
      "Optimized database performance to achieve sub-50ms lookup times under simulated peak commuter load."
    ],
    deliverables: [
      "Interactive bilingual transit portal with route calculators and fare breakdown tables.",
      "Digitized Dhaka and regional public transit route dataset.",
      "Automated benchmark test suite measuring query latency."
    ],
    technologies: ["Django", "PostgreSQL", "Next.js", "TypeScript", "MapLibre GL", "Redis", "Tailwind CSS"],
    verificationLink: "/projects/bhara-koto/",
    verificationLabel: "View Bhara Koto Case Study"
  },
  {
    id: "freelance-automation",
    role: "Freelance Python Automation & Backend Engineer",
    organization: "Independent Client Engagements",
    type: "Freelance Software Engineering",
    period: "2024 - 2026",
    location: "Remote",
    summary: "Delivered custom automation bots, high-throughput web scraping pipelines, and REST APIs for small businesses and technical clients.",
    responsibilities: [
      "Architected headless browser automation using Selenium to extract structured real-estate data and populate enterprise spreadsheets.",
      "Engineered social and internet utility monitoring bots with automated error recovery and notification dispatchers.",
      "Delivered clean, documented Python codebases adhering to PEP 8 standards with thorough setup guides."
    ],
    deliverables: [
      "Automated real estate data entry pipeline with Google Sheets API synchronization.",
      "Network bandwidth auditing bot with automated service-level reporting.",
      "Multiple client-tailored automation scripts with 99%+ uptime reliability."
    ],
    technologies: ["Python", "Selenium", "BeautifulSoup4", "Flask", "Google APIs", "Git"],
    verificationLink: "https://github.com/dibyasarothidibya-lang",
    verificationLabel: "View GitHub Repositories"
  },
  {
    id: "bncc-leadership",
    role: "Sergeant & Platoon Leader",
    organization: "Bangladesh National Cadet Corps (BNCC)",
    type: "Academic Leadership",
    period: "2023 - 2025",
    location: "Bangladesh",
    summary: "Commanded cadet platoons in national defense drills, emergency relief simulations, and civic duties.",
    responsibilities: [
      "Instructed junior cadets in field discipline, physical fitness, and tactical drill coordination.",
      "Coordinated squad mobilization during institutional events and civic emergencies.",
      "Maintained meticulous squad records, duty rosters, and communication logs."
    ],
    deliverables: [
      "Trained and mentored over 40 junior cadets in drill compliance and leadership ethics.",
      "Commended for tactical execution and disciplined command during annual evaluations."
    ],
    technologies: ["Field Command", "Disaster Protocols", "Squad Leadership", "Operational Logistics"]
  }
];
