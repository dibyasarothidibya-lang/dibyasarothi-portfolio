export interface Achievement {
  id: string;
  title: string;
  category: "Academic" | "Leadership" | "Technical" | "Creative";
  year: string;
  organization: string;
  badgeText: string;
  summary: string;
  details: string[];
  verified: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "Systems Architecture" | "Product Design" | "Game Engineering" | "Civic Tech";
  date: string;
  image: string;
  caption: string;
  context: string;
  tags: string[];
}

export const ACHIEVEMENTS_DATA: Achievement[] = [
  {
    id: "hsc-perfect-gpa",
    title: "Higher Secondary Certificate (HSC) — Perfect GPA 5.00",
    category: "Academic",
    year: "2025",
    organization: "Board of Intermediate and Secondary Education",
    badgeText: "Academic Excellence",
    summary: "Achieved the highest possible academic grade point average (5.00/5.00) in the Science discipline.",
    details: [
      "Demonstrated mastery in Higher Mathematics, Physics, Chemistry, and ICT.",
      "Maintained top-tier percentile ranking throughout rigorous academic evaluations.",
      "Graduation cohort of 2025."
    ],
    verified: true
  },
  {
    id: "ssc-golden-gpa",
    title: "Secondary School Certificate (SSC) — Golden GPA 5.00",
    category: "Academic",
    year: "2023",
    organization: "Board of Intermediate and Secondary Education",
    badgeText: "Golden A+",
    summary: "Earned Golden GPA 5.00 with straight A+ grades across all subject curricula.",
    details: [
      "Awarded highest institutional distinction for perfect academic performance.",
      "Concurrently served in youth leadership and institutional science exhibitions."
    ],
    verified: true
  },
  {
    id: "ielts-score",
    title: "IELTS Academic — 7.0 Overall Band Score",
    category: "Academic",
    year: "2025",
    organization: "IDP / British Council",
    badgeText: "English Proficiency",
    summary: "Demonstrated advanced academic English competence across Reading, Writing, Listening, and Speaking.",
    details: [
      "Validated readiness for international university research, lectures, and academic debates.",
      "Strong command of formal technical and analytical documentation."
    ],
    verified: true
  },
  {
    id: "bncc-sergeant-rank",
    title: "Appointed BNCC Sergeant",
    category: "Leadership",
    year: "2024",
    organization: "Bangladesh National Cadet Corps (BNCC)",
    badgeText: "Field Command",
    summary: "Promoted to the rank of Sergeant, commanding cadet squads in national drills and emergency operations.",
    details: [
      "Led drill formations, tactical field exercises, and physical endurance regimes.",
      "Entrusted with squad welfare, disciplinary enforcement, and administrative reporting.",
      "Exemplified military discipline, punctuality, and situational leadership."
    ],
    verified: true
  },
  {
    id: "documentary-scriptwriting",
    title: "Documentary Scriptwriting Recognition",
    category: "Creative",
    year: "2024",
    organization: "Institutional Media & Creative Board",
    badgeText: "Creative Writing",
    summary: "Honored for authoring structured, compelling documentary narrative scripts on regional history and education.",
    details: [
      "Researched and storyboarded multimedia narrative arcs for video productions.",
      "Synthesized complex historical events into accessible, high-impact verbal prose."
    ],
    verified: true
  },
  {
    id: "production-deployments",
    title: "Architected & Shipped 4 Complete Software Systems",
    category: "Technical",
    year: "2026",
    organization: "Independent Engineering",
    badgeText: "Production Systems",
    summary: "Independently engineered and deployed full-stack products across enterprise SaaS, healthcare AI, civic transit, and game systems.",
    details: [
      "ClientForge: Multi-tenant Django B2B platform with double-entry invoice math and Stripe billing.",
      "MediGuard AI: Healthcare verification platform with deterministic schema safeguards.",
      "Bhara Koto: Crowdsourced transit platform with graph-based staging and map visualizers.",
      "Ashenfall: 2D Metroidvania action game with kinematic physics and hierarchical boss state machines."
    ],
    verified: true
  }
];

export const GALLERY_DATA: GalleryItem[] = [
  {
    id: "clientforge-platform",
    title: "ClientForge B2B Multi-Tenant Architecture",
    category: "Systems Architecture",
    date: "October 2026",
    image: "/images/projects/clientforge-logo.jpg",
    caption: "Enterprise multi-tenant backend architecture featuring dynamic tenant scoping and invoice calculation engines.",
    context: "ClientForge platform identity and production design system.",
    tags: ["Django", "PostgreSQL", "Multi-Tenancy", "Next.js"]
  },
  {
    id: "mediguard-ecosystem",
    title: "MediGuard AI Architecture & Verification Interface",
    category: "Product Design",
    date: "October 2026",
    image: "/images/projects/mediguard-ecosystem.png",
    caption: "The multi-device healthcare verification interface enabling instant drug validation and verified RAG guidance.",
    context: "Product screenshot illustrating the mobile, tablet, and desktop responsive verification flow.",
    tags: ["Healthcare", "Pydantic", "Next.js", "AI Guardrails"]
  },
  {
    id: "mediguard-brand",
    title: "MediGuard Official Platform Identity",
    category: "Product Design",
    date: "September 2026",
    image: "/images/projects/mediguard-logo.png",
    caption: "Platform insignia representing pharmaceutical safety and verified evidence.",
    context: "Design system artifact establishing patient trust and clarity.",
    tags: ["Branding", "UI/UX", "Healthcare"]
  },
  {
    id: "bhara-koto-logo",
    title: "Bhara Koto Civic Transit Platform",
    category: "Civic Tech",
    date: "October 2026",
    image: "/images/projects/bhara-koto-logo.png",
    caption: "Community transit identity bringing fare transparency to millions of commuters in Bangladesh.",
    context: "Civic technology initiative designed for accessibility across mobile devices.",
    tags: ["Civic Tech", "Transit", "Bangladesh", "Open Data"]
  },
  {
    id: "bhara-koto-metro",
    title: "Dhaka Metro Rail Fare Calculation Matrix",
    category: "Civic Tech",
    date: "October 2026",
    image: "/images/projects/bhara-koto-metro.jpg",
    caption: "Verification of Dhaka Metro Rail stage intervals, station pricing, and transit corridor algorithms.",
    context: "Documentation of transit staging data modeling and automated route fare benchmarks.",
    tags: ["Metro Rail", "Fare Algorithms", "GIS", "Transit Staging"]
  },
  {
    id: "ashenfall-boss-fight",
    title: "Ashenfall: Boss-1 Combat Encounter",
    category: "Game Engineering",
    date: "October 2026",
    image: "/images/projects/ashenfall-boss.png",
    caption: "In-game frame of a high-intensity boss encounter driven by hierarchical finite state machines and dynamic URP lighting.",
    context: "Playmode screenshot validating telegraph animations, hitbox alignments, and atmospheric particle effects.",
    tags: ["Unity", "C#", "Boss AI", "URP Shaders", "Metroidvania"]
  },
  {
    id: "ashenfall-gameplay",
    title: "Ashenfall: Grounded Combat & Traversal Loop",
    category: "Game Engineering",
    date: "October 2026",
    image: "/images/projects/ashenfall-gameplay.png",
    caption: "Kinematic character controller testing slope navigation, coyote time jumps, and frame-buffered sword slashes.",
    context: "Gameplay prototype capturing the core responsive traversal feel and environment aesthetics.",
    tags: ["Kinematic Physics", "Input Buffering", "Combat Juice", "2D Pixel Art"]
  }
];
