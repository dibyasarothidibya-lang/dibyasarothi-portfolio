export interface EducationEntry {
  degree: string;
  field: string;
  institution?: string;
  location: string;
  yearOrPeriod: string;
  result: string;
  verified: boolean;
  highlights: string[];
  description: string;
}

export interface CertificationEntry {
  title: string;
  issuer: string;
  instructorOrTrack?: string;
  year: string;
  focus: string;
  skills: string[];
}

export interface AcademicHonor {
  title: string;
  organization: string;
  year: string;
  context: string;
  description: string;
}

export const EDUCATION_DATA: {
  formalEducation: EducationEntry[];
  languageProficiency: {
    test: string;
    overall: string;
    reading?: string;
    listening?: string;
    speaking?: string;
    writing?: string;
    date: string;
    verified: boolean;
    notes: string;
  };
  certifications: CertificationEntry[];
  honorsAndLeadership: AcademicHonor[];
  academicAspirations: {
    heading: string;
    statement: string;
    focusAreas: string[];
  };
} = {
  formalEducation: [
    {
      degree: "Higher Secondary Certificate (HSC)",
      field: "Science",
      location: "Bangladesh",
      yearOrPeriod: "Graduation Year: 2025",
      result: "GPA 5.00 / 5.00",
      verified: true,
      highlights: [
        "Rigorous curriculum covering Higher Mathematics, Physics, Chemistry, and Information Technology.",
        "Demonstrated consistent top-tier academic rigor in analytical and physical sciences."
      ],
      description: "Completed secondary science education with a perfect grade point average, building solid foundations in discrete mathematical logic, calculus, and scientific inquiry."
    },
    {
      degree: "Secondary School Certificate (SSC)",
      field: "Science",
      location: "Bangladesh",
      yearOrPeriod: "Completed 2023",
      result: "Golden GPA 5.00 / 5.00 (Perfect Straight A+ in all subjects)",
      verified: true,
      highlights: [
        "Earned Golden GPA 5.00 across all examination subjects.",
        "Active in student governance, science fairs, and national cadet corps drills."
      ],
      description: "Secondary science education completed with highest honors ('Golden A+'), reflecting discipline and high academic achievement across both sciences and humanities."
    }
  ],
  languageProficiency: {
    test: "IELTS Academic",
    overall: "7.0 Overall Band Score",
    date: "Verified 2025-2026",
    verified: true,
    notes: "Demonstrates advanced proficiency in technical writing, academic discourse, verbal defense, and reading comprehension suitable for international engineering programs and global team collaboration."
  },
  certifications: [
    {
      title: "100 Days of Code: Complete Python Pro Bootcamp",
      issuer: "Udemy / London App Brewery",
      instructorOrTrack: "Dr. Angela Yu",
      year: "2024",
      focus: "Python programming, object-oriented architecture, web automation (Selenium, BeautifulSoup), Flask, and data processing.",
      skills: ["Python", "OOP", "Automation", "REST APIs", "Web Scraping"]
    },
    {
      title: "Machine Learning Specialization",
      issuer: "DeepLearning.AI / Stanford Online",
      instructorOrTrack: "Andrew Ng",
      year: "2024-2025",
      focus: "Supervised learning, linear & logistic regression, gradient descent, neural network foundations, and evaluation metrics.",
      skills: ["Machine Learning", "Mathematics for ML", "Data Preprocessing", "Model Evaluation"]
    },
    {
      title: "TypeScript & Modern Full-Stack Engineering",
      issuer: "Independent Structured Curriculum",
      instructorOrTrack: "Enterprise Production Track",
      year: "2025",
      focus: "Type-level programming, strict TypeScript configurations, React Server Components, and Next.js App Router.",
      skills: ["TypeScript", "Next.js", "Design Patterns", "State Management"]
    },
    {
      title: "Django & Scalable Relational Database Architecture",
      issuer: "Advanced Engineering Practicum",
      instructorOrTrack: "Production Systems Track",
      year: "2025-2026",
      focus: "Relational database indexing, query optimization, multi-tenant middleware, transaction management, and Celery task execution.",
      skills: ["Django", "PostgreSQL", "Database Optimization", "Redis", "Celery"]
    }
  ],
  honorsAndLeadership: [
    {
      title: "Sergeant",
      organization: "Bangladesh National Cadet Corps (BNCC)",
      year: "2023 - 2025",
      context: "National Youth Organization under the Ministry of Defence",
      description: "Appointed to the rank of Sergeant. Led cadet squads through rigorous drill training, disaster preparedness protocols, and field leadership exercises, instilling personal discipline and command responsibility."
    },
    {
      title: "Documentary Scriptwriting & Narrative Recognition",
      organization: "Institutional Media & Creative Council",
      year: "2024",
      context: "Civic & Historical Documentation",
      description: "Recognized for authoring compelling documentary scripts capturing cultural heritage and educational initiatives, demonstrating clear narrative structure and communication skills."
    },
    {
      title: "Academic Excellence Awards",
      organization: "Institutional Academic Board",
      year: "2023, 2025",
      context: "Academic Merit",
      description: "Awarded multiple institutional citations for sustained highest-bracket GPA achievements in science and mathematics."
    }
  ],
  academicAspirations: {
    heading: "Academic Vision & International University Goals",
    statement: "I am actively preparing for undergraduate studies in Computer Science and Software Engineering at world-class international universities. My objective is to deepen my theoretical foundations in distributed systems, formal verification, computational complexity, and trustworthy AI systems, complementing my demonstrated ability to ship production software.",
    focusAreas: [
      "Distributed Systems & Fault Tolerance",
      "Formal Verification of Software Systems",
      "Reliable & Deterministic Machine Learning Systems",
      "Database Internals & Transaction Protocols"
    ]
  }
};
