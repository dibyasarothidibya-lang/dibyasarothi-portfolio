export interface LabExperiment {
  id: string;
  title: string;
  category: "AI & Validation" | "Backend & Multi-Tenancy" | "Transit Graph Algorithms" | "Game State Machines";
  difficulty: "Production Concept" | "Interactive Playground" | "Algorithmic Demo";
  summary: string;
  description: string;
  principlesDemonstrated: string[];
}

export const LAB_EXPERIMENTS: LabExperiment[] = [
  {
    id: "evidence-validator",
    title: "Evidence-First Medicine AI Guardrail Simulator",
    category: "AI & Validation",
    difficulty: "Interactive Playground",
    summary: "Simulates the MediGuard AI validation pipeline: contrast an unconstrained LLM vs a deterministic schema-enforced verification engine.",
    description: "Try querying synthetic medication names (both genuine and counterfeit). Watch how the unconstrained mode hallucinates dangerous dosages, while the deterministic engine validates against the relational registry, rejects fake molecules, and forces strict Pydantic compliance.",
    principlesDemonstrated: [
      "Zero-tolerance hallucination rejection",
      "Pydantic JSON schema output gating",
      "Relational fallback for unverified entities"
    ]
  },
  {
    id: "tenant-isolator",
    title: "Multi-Tenant QuerySet Boundary Inspector",
    category: "Backend & Multi-Tenancy",
    difficulty: "Interactive Playground",
    summary: "Inspect how thread-local tenant middleware automatically scopes database queries to prevent Insecure Direct Object References (IDOR).",
    description: "Switch between simulated enterprise tenants (e.g. 'Acme Corp' vs 'Stark Logistics'). Execute object lookups by UUID and observe how the custom QuerySet manager injects organization constraints at the SQL level, rejecting cross-tenant attacks.",
    principlesDemonstrated: [
      "Thread-safe tenant context injection",
      "Automatic SQL WHERE clause scoping",
      "IDOR attack prevention by structural design"
    ]
  },
  {
    id: "transit-fare-calc",
    title: "Graph Transit Staging & Fare Matrix Engine",
    category: "Transit Graph Algorithms",
    difficulty: "Algorithmic Demo",
    summary: "Calculates public transit fares across ordered route stages with minimum fare rules and Dhaka Metro Rail pricing formulas.",
    description: "Select origin and destination stations across simulated bus lines or Metro Rail stations. Observe the staged distance calculation, transit node traversal, and deterministic fare computation.",
    principlesDemonstrated: [
      "Directed graph sequence calculation",
      "Distance-weighted fare band math",
      "Sub-millisecond cached route evaluation"
    ]
  },
  {
    id: "boss-state-machine",
    title: "Hierarchical Boss Combat State Machine Visualizer",
    category: "Game State Machines",
    difficulty: "Interactive Playground",
    summary: "Interactive finite state machine simulator modeling boss behavior phases, telegraph windows, and hit-stop frames.",
    description: "Trigger player proximity actions and attacks. Observe the boss state transitions: Idle → Telegraph → Attack Slash → Hit-stop → Recovery Cooldown → Phase Transition when HP falls below 50%.",
    principlesDemonstrated: [
      "Hierarchical Finite State Machine (HFSM) transitions",
      "Telegraphing and player anticipation windows",
      "Deterministic cooldown state loops"
    ]
  }
];
