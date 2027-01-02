export type AlmirahSceneKey =
  | "mediguard"
  | "admind"
  | "voiceops"
  | "data-harbour"
  | "clientforge"
  | "omnios"
  | "primus"
  | "bhara-koto"
  | "ashenfall"
  | "clean-blog"
  | "flask-jinja"
  | "personal-card"
  | "flight-deal"
  | "data-entry"
  | "gym-bot"
  | "speed-bot"
  | "insta-bot"
  | "selenium-suite"
  | "quizzler"
  | "french-cards"
  | "higher-lower"
  | "snake"
  | "ping-pong"
  | "tindog";

export interface GrandExhibit {
  id: string;
  slug: string;
  name: string;
  exhibitTitle: string;
  shortDesc: string;
  status: "Shipped" | "Active Development" | "Architecture Concept" | "Experiment";
  visibility: "Public" | "Private";
  tech: string[];
  scene: AlmirahSceneKey;
  repoUrl?: string;
  liveUrl?: string;
  screenshot?: string;
  screenshotCaption?: string;
  note: string;
}

export interface AlmirahFace {
  id: number;
  numeral: string;
  satellite: string;
  title: string;
  subtitle: string;
  exhibits: GrandExhibit[];
}

export const GRAND_ALMIRAH_FACES: AlmirahFace[] = [
  {
    id: 0,
    numeral: "I",
    satellite: "Stella",
    title: "Principal Inventions",
    subtitle: "Flagship Production & Active Core Systems",
    exhibits: [
      {
        id: "1.1",
        slug: "mediguard-ai",
        name: "MediGuard AI",
        exhibitTitle: "The Verification Laboratory",
        shortDesc:
          "Post-visit healthcare verification platform built on Django, Next.js, PostgreSQL + pgvector, and Azure—verifying nearly 50,000 DGDA and live openFDA drug records via 5 FastMCP servers, Corrective RAG, and 2-step phone-bound QR scanning.",
        status: "Shipped",
        visibility: "Public",
        tech: ["Django REST", "PostgreSQL + pgvector", "Next.js", "FastMCP", "Azure"],
        scene: "mediguard",
        repoUrl: "https://github.com/dibyasarothidibya-lang/Mediguard-AI",
        liveUrl: "https://mediguard.us.ci/",
        screenshot: "/images/projects/mediguard-ecosystem.png",
        screenshotCaption: "MediGuard AI ecosystem showcase prepared for CloudCamp 2026.",
        note: "Deterministic registry lookups run strictly before any language model speaks.",
      },
      {
        id: "1.2",
        slug: "admind",
        name: "AdMind",
        exhibitTitle: "The Automation Works",
        shortDesc:
          "Pure-Rust 5-crate SaaS automation backend built with Axum, SQLite (WAL + foreign keys), Argon2id auth, API keys, background JobWorker, and explicit reporting for unconfigured external providers.",
        status: "Active Development",
        visibility: "Private",
        tech: ["Rust", "Axum", "SQLite (WAL)", "Argon2id", "Docker"],
        scene: "admind",
        note: "Separates core traits, config, DB, API, and server across 5 Cargo crates.",
      },
      {
        id: "1.3",
        slug: "voiceops",
        name: "VoiceOPS",
        exhibitTitle: "The Department of Signals",
        shortDesc:
          "Async-first multi-tenant AI voice operations platform with pluggable Twilio, Vapi, and Retell adapters, double-enforced PostgreSQL Row-Level Security (RLS), and Redis / ARQ workflow execution.",
        status: "Active Development",
        visibility: "Private",
        tech: ["FastAPI", "PostgreSQL RLS", "Redis / ARQ", "Next.js", "TypeScript"],
        scene: "voiceops",
        note: "Database-layer RLS guards every tenant query alongside FastAPI RBAC.",
      },
      {
        id: "1.4",
        slug: "data-harbour",
        name: "Data Harbour",
        exhibitTitle: "The Bureau of Records",
        shortDesc:
          "Multi-tenant web extraction, OCR, and streaming data platform turning static HTML, JS-rendered sites, REST APIs, and multi-format documents into validated, deduplicated datasets.",
        status: "Active Development",
        visibility: "Private",
        tech: ["Python", "Playwright", "BeautifulSoup", "Docker"],
        scene: "data-harbour",
        note: "Headless Chromium is reserved strictly for JS-rendered targets; SSRF guards enforced.",
      },
      {
        id: "1.5",
        slug: "clientforge",
        name: "ClientForge",
        exhibitTitle: "The Operations Foundry",
        shortDesc:
          "Dual-repository multi-tenant B2B SaaS platform (Next.js frontend + Django 5.1 & PostgreSQL 17 backend) managing clients, proposals, invoices, and Stripe payments with Decimal precision.",
        status: "Active Development",
        visibility: "Private",
        tech: ["Next.js", "Django 5.1", "PostgreSQL 17", "Stripe"],
        scene: "clientforge",
        screenshot: "/images/projects/clientforge-logo.jpg",
        screenshotCaption: "ClientForge brand mark from the dual-repository workspace.",
        note: "Uses Decimal arithmetic and row-level concurrency locks for invoice mutations.",
      },
      {
        id: "1.6",
        slug: "omnios",
        name: "OmniOS",
        exhibitTitle: "The Commercial Exchange",
        shortDesc:
          "Omnichannel commerce operating system unifying social inboxes, marketplace orders, and courier fulfillment (including RedX verification) into one canonical TypeScript order lifecycle.",
        status: "Active Development",
        visibility: "Private",
        tech: ["TypeScript", "Next.js 14", "Express.js", "Jest"],
        scene: "omnios",
        note: "Normalizes chat inquiries and marketplace orders before courier dispatch.",
      },
    ],
  },
  {
    id: 1,
    numeral: "II",
    satellite: "Shaka",
    title: "Systems & Infrastructure",
    subtitle: "Reconciliation, Civic Mapping, Games & Web Apps",
    exhibits: [
      {
        id: "2.1",
        slug: "primus",
        name: "Primus",
        exhibitTitle: "The Reconciliation Ledger",
        shortDesc:
          "Enterprise data reliability and recovery platform modeling 7 explicit operation states (separating acknowledged from independently verified) for HubSpot CRM & QuickBooks sync.",
        status: "Architecture Concept",
        visibility: "Private",
        tech: ["TypeScript", "PostgreSQL", "State Machine"],
        scene: "primus",
        note: "Never treats HTTP 200 as proof of final consistency without read-back checks.",
      },
      {
        id: "2.2",
        slug: "bhara-koto",
        name: "Bhara Koto",
        exhibitTitle: "Transit Cartography Room",
        shortDesc:
          "Map-first public transit fare discovery platform for Bangladesh featuring a BRTA CNG engine, DMTCL 16-station Metro Rail fare matrix, and MapLibre GL vector tiles.",
        status: "Active Development",
        visibility: "Private",
        tech: ["Django REST", "PostgreSQL", "Next.js 16", "MapLibre GL"],
        scene: "bhara-koto",
        screenshot: "/images/projects/bhara-koto-metro.jpg",
        screenshotCaption: "Dhaka Metro Rail reference visual for Bhara Koto.",
        note: "Uses OpenFreeMap vector tiles to avoid recurring proprietary map API bills.",
      },
      {
        id: "2.3",
        slug: "ashenfall",
        name: "Ashenfall",
        exhibitTitle: "Forgotten Crown Citadel",
        shortDesc:
          "Indie game project built in C# — Echoes of the Forgotten Crown — exploring combat encounters, boss design, and atmospheric level craft.",
        status: "Active Development",
        visibility: "Private",
        tech: ["C#", "Game Dev", "State Machines"],
        scene: "ashenfall",
        screenshot: "/images/projects/ashenfall-gameplay.png",
        screenshotCaption: "Ashenfall gameplay capture.",
        note: "Private indie game prototype under active development.",
      },
      {
        id: "2.4",
        slug: "clean-blog",
        name: "Clean Blog",
        exhibitTitle: "The Editorial Press",
        shortDesc:
          "Responsive personal publishing web application built with Python, Flask, Jinja2 template partials, and Bootstrap 5.",
        status: "Shipped",
        visibility: "Public",
        tech: ["Python", "Flask", "Jinja2", "Bootstrap 5"],
        scene: "clean-blog",
        repoUrl: "https://github.com/dibyasarothidibya-lang/Clean-Blog-Flask-Bootstrap",
        note: "Modular Jinja2 partial architecture for clean editorial publishing.",
      },
      {
        id: "2.5",
        slug: "flask-jinja-blog",
        name: "Flask Jinja Blog",
        exhibitTitle: "The Templating Foundry",
        shortDesc:
          "Server-side rendered web applications built with Python, Flask, and Jinja2 including a dynamic blog and API demographic predictor.",
        status: "Shipped",
        visibility: "Public",
        tech: ["Python", "Flask", "Jinja2", "HTML"],
        scene: "flask-jinja",
        repoUrl: "https://github.com/dibyasarothidibya-lang/Flask-Jinja-Blog-And-Templating",
        note: "Dynamic server-side templating with live external API data.",
      },
      {
        id: "2.6",
        slug: "flask-personal-card",
        name: "Flask Calling Card",
        exhibitTitle: "The Calling-Card Cabinet",
        shortDesc:
          "Personal portfolio and digital business card website built with Python and Flask using Jinja2 templates and custom static assets.",
        status: "Shipped",
        visibility: "Public",
        tech: ["Python", "Flask", "HTML", "CSS"],
        scene: "personal-card",
        repoUrl: "https://github.com/dibyasarothidibya-lang/Flask-Personal-Website-Card",
        note: "Compact single-card web identity served via Flask.",
      },
    ],
  },
  {
    id: 2,
    numeral: "III",
    satellite: "Lilith",
    title: "Automation & Intelligence",
    subtitle: "Trackers, Scrapers, Bots & WebDriver Engines",
    exhibits: [
      {
        id: "3.1",
        slug: "flight-deal-finder",
        name: "Flight Deal Finder",
        exhibitTitle: "The Fare Observatory",
        shortDesc:
          "Automated flight price tracker and WhatsApp alert bot powered by Python, SerpApi (Google Flights), Sheety, Twilio, and requests-cache.",
        status: "Shipped",
        visibility: "Public",
        tech: ["Python", "SerpApi", "Twilio", "Sheety"],
        scene: "flight-deal",
        repoUrl: "https://github.com/dibyasarothidibya-lang/Flight-Deal-Finder",
        note: "Dispatches instant WhatsApp alerts when fares drop below target thresholds.",
      },
      {
        id: "3.2",
        slug: "data-entry-automation",
        name: "Data Entry Bot",
        exhibitTitle: "The Ledger Scribe",
        shortDesc:
          "Automated scraping and data entry bot built with Python, BeautifulSoup, and Selenium that extracts real estate listings and auto-fills Google Forms & Sheets.",
        status: "Shipped",
        visibility: "Public",
        tech: ["Python", "BeautifulSoup", "Selenium"],
        scene: "data-entry",
        repoUrl: "https://github.com/dibyasarothidibya-lang/Data-Entry-Automation-Bot",
        note: "Bridges unstructured HTML listings into structured spreadsheet entries.",
      },
      {
        id: "3.3",
        slug: "gym-booking-bot",
        name: "Gym Booking Bot",
        exhibitTitle: "Reservation Clockwork",
        shortDesc:
          "Automated gym class reservation bot using Selenium WebDriver with persistent Chrome profiles, network retry resilience, and booking verification.",
        status: "Shipped",
        visibility: "Public",
        tech: ["Python", "Selenium", "Chrome Profiles"],
        scene: "gym-bot",
        repoUrl: "https://github.com/dibyasarothidibya-lang/Gym-Class-Booking-Bot",
        note: "Retries transient failures and confirms final reservation state.",
      },
      {
        id: "3.4",
        slug: "speed-twitter-bot",
        name: "Speed Telegraph Bot",
        exhibitTitle: "The Bandwidth Telegraph",
        shortDesc:
          "Automated internet speed tester and Twitter/X alert bot built with Python and Selenium WebDriver that benchmarks ISP throughput on Speedtest.net.",
        status: "Shipped",
        visibility: "Public",
        tech: ["Python", "Selenium", "Speedtest"],
        scene: "speed-bot",
        repoUrl: "https://github.com/dibyasarothidibya-lang/Internet-Speed-Twitter-Bot",
        note: "Compares live upload/download throughput against contracted SLA targets.",
      },
      {
        id: "3.5",
        slug: "insta-follower-bot",
        name: "Social Discovery Bot",
        exhibitTitle: "Social Discovery Engine",
        shortDesc:
          "Automated social discovery script using Selenium WebDriver to handle profile navigation, modal dialogs, and lazy-load scrolling.",
        status: "Experiment",
        visibility: "Public",
        tech: ["Python", "Selenium"],
        scene: "insta-bot",
        repoUrl: "https://github.com/dibyasarothidibya-lang/Instagram-Follower-Bot",
        note: "Educational automation exercise exploring modal & lazy-scroll DOM flows.",
      },
      {
        id: "3.6",
        slug: "selenium-suite",
        name: "Selenium Suite",
        exhibitTitle: "Browser Automaton Suite",
        shortDesc:
          "Collection of Python Selenium WebDriver scripts featuring a Python.org event scraper, web form automator, and Cookie Clicker bot.",
        status: "Shipped",
        visibility: "Public",
        tech: ["Python", "Selenium WebDriver"],
        scene: "selenium-suite",
        repoUrl: "https://github.com/dibyasarothidibya-lang/Selenium-Webdriver-Automation",
        note: "Demonstrates locator resilience, timed loops, and automated form entry.",
      },
    ],
  },
  {
    id: 3,
    numeral: "IV",
    satellite: "Pythagoras",
    title: "Experimental Collection",
    subtitle: "Desktop Apps, Games & Interactive Utilities",
    exhibits: [
      {
        id: "4.1",
        slug: "quizzler",
        name: "Quizzler",
        exhibitTitle: "The Trivia Cabinet",
        shortDesc:
          "True/False trivia desktop app built with Python, Tkinter, and OpenTDB API featuring live score tracking, HTML entity decoding, and animated feedback.",
        status: "Shipped",
        visibility: "Public",
        tech: ["Python", "Tkinter", "OpenTDB API"],
        scene: "quizzler",
        repoUrl: "https://github.com/dibyasarothidibya-lang/Quizzler-Desktop-Quiz-App",
        note: "Fetches live questions dynamically and decodes HTML entities cleanly.",
      },
      {
        id: "4.2",
        slug: "french-cards",
        name: "French Cards",
        exhibitTitle: "The Lexicon Flashcards",
        shortDesc:
          "Interactive French flashcard desktop app built with Python, Tkinter, and Pandas featuring 3-second auto-flip timers and persistent vocabulary progress.",
        status: "Shipped",
        visibility: "Public",
        tech: ["Python", "Tkinter", "Pandas"],
        scene: "french-cards",
        repoUrl: "https://github.com/dibyasarothidibya-lang/Language-Learning-FRENCH-CARDS",
        note: "Saves unlearned words automatically via Pandas CSV persistence.",
      },
      {
        id: "4.3",
        slug: "higher-lower-flask",
        name: "Higher-Lower Game",
        exhibitTitle: "The Probability Dial",
        shortDesc:
          "Interactive number-guessing web game built with Python and Flask featuring dynamic URL parameter routing and animated feedback.",
        status: "Experiment",
        visibility: "Public",
        tech: ["Python", "Flask", "Dynamic Routing"],
        scene: "higher-lower",
        repoUrl: "https://github.com/dibyasarothidibya-lang/Higher-Lower-Game-Flask",
        note: "Explores Flask dynamic integer route converters and response rendering.",
      },
      {
        id: "4.4",
        slug: "gui-snake",
        name: "GUI Snake Game",
        exhibitTitle: "The Serpentine Engine",
        shortDesc:
          "Classic desktop Snake game implemented in Python with object-oriented game loop, collision detection, and score tracking.",
        status: "Shipped",
        visibility: "Public",
        tech: ["Python", "OOP", "Turtle GUI"],
        scene: "snake",
        repoUrl: "https://github.com/dibyasarothidibya-lang/GUI-SNAKE-GAME",
        note: "Clean separation across Snake, Food, and Scoreboard classes.",
      },
      {
        id: "4.5",
        slug: "gui-pong",
        name: "Ping-Pong GUI",
        exhibitTitle: "The Pendulum Court",
        shortDesc:
          "Classic two-player desktop Ping-Pong game built in Python with physics bounce velocity scaling and scoreboard rendering.",
        status: "Shipped",
        visibility: "Public",
        tech: ["Python", "OOP", "Turtle GUI"],
        scene: "ping-pong",
        repoUrl: "https://github.com/dibyasarothidibya-lang/Ping-Pong-Game-GUI-",
        note: "Progressive ball speed acceleration on every paddle rally.",
      },
      {
        id: "4.6",
        slug: "tindog-bot",
        name: "OAuth Swipe Bot",
        exhibitTitle: "OAuth Window Automaton",
        shortDesc:
          "Automated browser interaction script exploring multi-window OAuth sign-in handling and onboarding dialog dismissal in Selenium.",
        status: "Experiment",
        visibility: "Public",
        tech: ["Python", "Selenium", "OAuth Windows"],
        scene: "tindog",
        repoUrl: "https://github.com/dibyasarothidibya-lang/TinDog-Auto-Swiping-Bot",
        note: "Practice script for multi-window handle switching in WebDriver.",
      },
    ],
  },
];
