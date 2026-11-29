/**
 * Verified engineering dataset for Subhankar Dey.
 * Grounded in live GitHub (github.com/Subhankar803) and local project codebases.
 */

const ROLE_TITLES = [
  "Data Scientist & Pipeline Engineer",
  "Data Engineer · ETL, Parquet & PostGIS",
  "Python & FastAPI Full-Stack Developer",
  "1x Hackathon Winner • Team Zig Zag"
];

const COMPETENCIES = [
  {
    id: "pipelines",
    icon: "database",
    title: "Data & ETL Pipelines",
    desc: "Automated multi-source API collectors, Pandas wrangling, Apache Parquet (PyArrow) caching, PostGIS spatial ETL, and two-tier Redis TTL caches."
  },
  {
    id: "ml",
    icon: "activity",
    title: "Data Science & Applied ML",
    desc: "NumPy, Pandas, SciPy statistical testing, scikit-learn classifiers & regressors, LinearRegression forecasting, z-score anomaly detection, and ELA/pHash forensics."
  },
  {
    id: "infra",
    icon: "layers",
    title: "Databases & Big Data Storage",
    desc: "PostgreSQL (PostGIS / pgvector), MySQL 8, MongoDB, SQLite, Redis 7, Alembic migrations, Docker Compose stacks, and OSRM geospatial routing."
  },
  {
    id: "fastapi",
    icon: "server",
    title: "FastAPI & Backend Systems",
    desc: "Layered Python REST & WebSocket architectures (routes / services / ORM / Pydantic v2), JWT & OTP auth, and asyncio background loops."
  },
  {
    id: "fullstack",
    icon: "layout",
    title: "Full-Stack Web & BI Dashboards",
    desc: "React 18 SPAs, Vite, Tailwind CSS, Chart.js & Leaflet visualizations, and vanilla ES6+ interfaces cleanly decoupled over CORS and proxies."
  },
  {
    id: "llm",
    icon: "cpu",
    title: "LLMs, Tool-Calling & RAG",
    desc: "Multi-provider orchestration across Groq, Gemini, Claude, OpenAI, xAI Grok & OpenRouter with FAISS / pgvector retrieval and structured extraction."
  }
];

const PROJECTS = [
  {
    id: "weather-xpose",
    index: "01",
    year: "2026",
    title: "Weather Xpose",
    subtitle: "National Weather Big Data Analytics & Disinformation Verification Platform",
    status: "Shipped · Public",
    statusType: "shipped",
    categories: ["fullstack", "pipelines"],
    repoUrl: "https://github.com/Subhankar803/WeatherXpose",
    repoLabel: "Subhankar803/WeatherXpose",
    role: "Backend, ML Pipeline & System Architecture",
    summary:
      "Crowdsourced weather intelligence platform for India ingesting official meteorological bulletins, news feeds, and citizen reports — scoring report authenticity with 4 pretrained ML models and media forensics on an interactive Leaflet dashboard.",
    flow: [
      "IMD / OpenWeather / GNews",
      "300s Scheduler",
      "ELA & pHash Forensics",
      "4 sklearn Models",
      "5-Signal Truth Score",
      "Redis 2-Tier Cache"
    ],
    highlights: [
      "Multi-source BaseCollector pipeline polling IMD Nowcast RSS, OpenWeatherMap, Windy v2, GNews & NewsData.io",
      "4 pretrained scikit-learn models: disaster text classifier, weather code classifier, 20-feature flood regressor & event classifier",
      "Media forensics (ELA, perceptual hashing, 8px latent-grid autocorrelation, EXIF validation) to auto-reject synthetic fakes",
      "Two-tier Redis + JSON disk cache (10-min live grid + 7-day severe event alerts) with MySQL / SQLite persistence"
    ],
    stack: ["Python", "FastAPI", "scikit-learn", "Redis", "SQLAlchemy", "MySQL", "Leaflet", "Docker"],
    architecture: {
      overview:
        "Decoupled multi-tier platform: a Python proxy server bridges the 7-page Leaflet UI to a layered FastAPI core separating routes, verification services, ML inference, and periodic data collectors.",
      modules: [
        { path: "app/ingestion/", desc: "BaseCollector adapters for IMD RSS, OpenWeatherMap, Windy, GNews & NewsData.io" },
        { path: "scheduler/run_collectors.py", desc: "Standalone 300s ingestion polling loop + admin trigger endpoint" },
        { path: "app/ml/trained_model.py", desc: "Loads 4 pretrained joblib/pickle models for classification & flood risk" },
        { path: "app/services/image_forensics.py", desc: "Perceptual hash, Error Level Analysis, EXIF/ICC & latent-grid tamper checks" },
        { path: "app/services/verification_engine.py", desc: "Weighted 5-signal truth scoring engine classifying Othentic / Underprocess / Fake" },
        { path: "app/services/cache_service.py", desc: "Redis two-tier TTL cache with resilient in-memory and disk JSON fallback" }
      ],
      storage: "MySQL 8.0 (Docker) / SQLite via SQLAlchemy ORM; Redis 7 + disk JSON cache; Alembic migrations."
    }
  },
  {
    id: "talking-rabbitt",
    index: "02",
    year: "2026",
    title: "Talking Rabbitt",
    subtitle: "Conversational AI Business Intelligence & Parquet Analytics Engine",
    status: "Hackathon MVP · Public",
    statusType: "shipped",
    categories: ["fullstack", "llm", "pipelines"],
    repoUrl: "https://github.com/Subhankar803/Talking_Rabbitt",
    repoLabel: "Subhankar803/Talking_Rabbitt",
    role: "Full-Stack & Data Pipeline Developer (Crazy Build 2026)",
    summary:
      "Built at Crazy Build 2026 (JISCE Coding Club) with Team Alu Posto. Ingests raw CSV/Excel spreadsheets, cleans and caches them as Apache Parquet, and answers natural-language text or voice queries with grounded Pandas execution and Chart.js plots.",
    flow: [
      "CSV / XLSX Upload",
      "Pandas Cleaning ETL",
      "PyArrow Parquet Cache",
      "Multi-LLM Tool Calling",
      "LinearReg Forecast",
      "Chart.js Dashboard"
    ],
    highlights: [
      "Automated ETL cleaner: whitespace stripping, deduplication, median/mode null imputation, date inference & schema typing",
      "Hybrid storage: MySQL manages users, chat sessions & forecasts while DataFrames persist as Apache Parquet files",
      "Multi-provider LLM tool-calling (Groq, Gemini, Claude, OpenAI, xAI Grok, OpenRouter) executing real Pandas queries",
      "Z-score anomaly detection, period drop-driver attribution & 1–24 period LinearRegression forecasting with R² scoring"
    ],
    stack: ["Python", "FastAPI", "Pandas", "PyArrow / Parquet", "scikit-learn", "Groq / Multi-LLM", "MySQL", "Chart.js"],
    architecture: {
      overview:
        "Single FastAPI server powering an 8-page BI frontend alongside decoupled services for spreadsheet ETL, Parquet caching, statistical anomaly detection, regression forecasting, and LLM tool orchestration.",
      modules: [
        { path: "backend/services/pandas_processor.py", desc: "Cleans up to 25MB CSV/XLSX files, imputes nulls, and auto-classifies column schemas" },
        { path: "backend/services/dataset_cache.py", desc: "Two-tier cache keeping hot DataFrames in memory and persisting on disk as Parquet" },
        { path: "backend/services/chat_engine.py", desc: "Multi-provider LLM tool-calling engine binding query_dataset with local fallback" },
        { path: "backend/services/analytics_engine.py", desc: "Monthly resampling, z-score anomaly detection & period drop attribution" },
        { path: "backend/services/forecast_engine.py", desc: "1–24 period scikit-learn LinearRegression forecasting with R² confidence" }
      ],
      storage: "MySQL (talking_rabbitt) for metadata/sessions + storage/cache/*.parquet via PyArrow."
    }
  },
  {
    id: "story-wave",
    index: "03",
    year: "2026",
    title: "Story Wave",
    subtitle: "AI Narrative Co-Writer, Continuity Auditor & Soundscape Studio",
    status: "v1.0 Shipped · Public",
    statusType: "shipped",
    categories: ["fullstack", "llm"],
    repoUrl: "https://github.com/Subhankar803/Story_Wave",
    repoLabel: "Subhankar803/Story_Wave",
    role: "Full-Stack & AI Pipeline Engineer (Team Zig Zag)",
    summary:
      "Continuity-aware AI co-writer for long-form fiction. Extracts a structured Story Bible from chapters, retrieves context via 128-dim cosine embeddings to flag cross-chapter contradictions, and synthesizes emotional narration and ambient soundscapes.",
    flow: [
      "Chapter / DOCX / PDF",
      "Gemini Fact Extractor",
      "128-Dim Cosine RAG",
      "4-Category Checker",
      "Audited Co-Writer",
      "WebSocket + Soundscape"
    ],
    highlights: [
      "Schema-validated Story Bible extraction capturing (entity, attribute, value, chapter, day, verbatim quote) & world rules",
      "Deterministic 128-dim hashing embeddings with cosine similarity retrieval scoping prior canon before consistency checks",
      "Audited AI co-writing generating 3 branching scenes & 3 in-voice dialogue options verified before display",
      "Mounted /soundscape sub-app combining Gemini planning, edge-tts narration & procedural/GPU ambient audio mixing"
    ],
    stack: ["Python", "FastAPI", "Google Gemini", "PostgreSQL (pgvector)", "SQLAlchemy 2.0", "Alembic", "WebSockets", "Docker"],
    architecture: {
      overview:
        "Layered FastAPI application with REST + WebSocket live updates, a mounted audio sub-application, Alembic-managed PostgreSQL pgvector persistence, and interactive SVG Story Bible visualization.",
      modules: [
        { path: "backend/app/services/model_adapter.py", desc: "Unified Gemini adapter (2.5-flash / 2.0-flash / 1.5-pro) with offline deterministic fallback" },
        { path: "backend/app/services/extractor.py", desc: "Parses chapters into structured Story Bible facts and rules with verbatim quotes" },
        { path: "backend/app/services/retriever.py", desc: "128-dim embedding generator and cosine retriever for historical continuity lookup" },
        { path: "backend/app/services/checker.py", desc: "Cross-chapter contradiction detector across 4 canon categories" },
        { path: "story-wave-soundscape/", desc: "Adaptive ambient audio studio via MOSS-SoundEffect or procedural NumPy synthesizer" }
      ],
      storage: "PostgreSQL 16 (pgvector) in Docker Compose; SQLite for local dev; Alembic versioned migrations."
    }
  },
  {
    id: "skillproof",
    index: "04",
    year: "2026",
    title: "SkillProof",
    subtitle: "AI Student Skill Verification & Opportunity Matching Platform",
    status: "Shipped · Public",
    statusType: "shipped",
    categories: ["fullstack", "llm", "pipelines"],
    repoUrl: "https://github.com/sunithkonar5-a11y/Team-ZigZag",
    repoLabel: "sunithkonar5-a11y/Team-ZigZag",
    role: "Backend & LLM Matching Collaborator (Team Zig Zag)",
    summary:
      "Evidence-backed talent matching platform ingesting public GitHub repos and PDF/DOCX resumes, extracting verified skills with Anthropic Claude, normalizing 100+ tech aliases, and matching students to roles and complementary teammates.",
    flow: [
      "Async GitHub + Resume ETL",
      "Claude Skill Extraction",
      "100+ Alias Map",
      "SHA-256 Cache",
      "Pandas Weighted Matcher",
      "React 18 Portal"
    ],
    highlights: [
      "Concurrent GitHub REST ingestion (httpx + asyncio.gather) paired with pypdf & DOCX XML extraction",
      "Anthropic Claude API integration with JSON repair retry loops and heuristic regex fallback",
      "Weighted opportunity matching in Pandas + complementary teammate finder (70% gap coverage / 30% shared base)",
      "React 18 + Vite + Tailwind dual student & recruiter portal backed by pytest test coverage"
    ],
    stack: ["Python", "FastAPI", "React 18", "Vite", "Tailwind CSS", "Anthropic Claude", "Pandas", "MySQL / SQLite"],
    architecture: {
      overview:
        "Decoupled React 18 SPA frontend proxied to a FastAPI REST backend with modular routers for auth, profile, match, org, teammates, and resume advisory.",
      modules: [
        { path: "services/github.py", desc: "Async GitHub REST client pulling repo metadata, topics & README excerpts concurrently" },
        { path: "services/llm.py", desc: "AsyncAnthropic SDK integration with JSON repair retry & deterministic fallback" },
        { path: "services/normalize.py", desc: "Normalizes skills against 100+ canonical entries in skill_aliases.json" },
        { path: "services/matching.py", desc: "Pandas-driven opportunity scoring with fit explanations and gap actions" },
        { path: "services/resume_advisor.py", desc: "Generates candidate archetypes, readiness scores & tailored project blueprints" }
      ],
      storage: "MySQL 8 (Docker) with SQLite fallback (skillproof.db) + normalized opportunities catalog."
    }
  },
  {
    id: "journai",
    index: "05",
    year: "2026",
    title: "JournAI",
    subtitle: "Geospatial AI Travel Assistant, FAISS RAG & SOS Routing System",
    status: "In Progress · Private",
    statusType: "progress",
    categories: ["fullstack", "llm", "pipelines"],
    repoUrl: null,
    repoLabel: "HyperFusion_Private (Private Repo)",
    role: "Backend, Geospatial ETL & AI Architect",
    summary:
      "Safety-first travel planner combining budget destination search, multi-provider LLM chat, offline OpenStreetMap road-graph and FAISS vector index ETL scripts, self-hosted OSRM routing, and live SOS emergency lookups.",
    flow: [
      "OSM / CSV Dataset ETL",
      "FAISS + MiniLM Index",
      "PostGIS Spatial Layer",
      "Groq / Claude / OpenAI",
      "OSRM + Overpass SOS",
      "Twilio SMS Alerts"
    ],
    highlights: [
      "Offline geospatial & vector ETL scripts: osmnx road-graph downloader, tippecanoe PMTiles & FAISS index builder",
      "Multi-provider LLM chat (Groq Llama 3.3 70B, Claude 3.5 Sonnet, GPT-4o-mini) with RAG-lite destination context",
      "SOS subsystem querying OSM Overpass for nearby hospitals/police and dispatching Twilio SMS location alerts",
      "Optional PostgreSQL + PostGIS (GeoAlchemy2) spatial database and Dockerized OSRM routing proxy"
    ],
    stack: ["Python", "FastAPI", "PostgreSQL + PostGIS", "FAISS", "LangChain", "osmnx", "OSRM (Docker)", "Twilio"],
    architecture: {
      overview:
        "Modular FastAPI backend structured into api/, services/, models/, db/, and core/ layers, reading via Pandas or persisting spatially into PostGIS alongside Dockerized OSRM.",
      modules: [
        { path: "Backend/data_processing/build_osm_graph.py", desc: "Downloads drivable OpenStreetMap road graphs via osmnx to GraphML" },
        { path: "Backend/data_processing/build_vector_index.py", desc: "Encodes destinations with all-MiniLM-L6-v2 into a local FAISS index" },
        { path: "Backend/app/db/init_db.py", desc: "Enables PostGIS extension and ingests destination records into PostgreSQL" },
        { path: "Backend/app/services/llm_service.py", desc: "Unified chat abstraction across Groq, Anthropic, and OpenAI" },
        { path: "Routing/docker-compose.yml", desc: "Self-hosted OSRM routing + PostGIS container stack" }
      ],
      storage: "Pandas CSV / PostgreSQL + PostGIS (GeoAlchemy2); local FAISS index; OSRM graph files."
    }
  },
  {
    id: "developers-world",
    index: "06",
    year: "2026",
    title: "Developer's World (Doc-Streak)",
    subtitle: "Real-Time Developer Knowledge Platform with Hybrid ML/LLM Routing",
    status: "Active Build · Private",
    statusType: "progress",
    categories: ["fullstack", "llm"],
    repoUrl: null,
    repoLabel: "HackInverse-1.0_private (Active Build)",
    role: "Lead Backend, ML Classifier & Real-Time Systems",
    summary:
      "A 3,293-line FastAPI community platform where developers publish rich-text, PDF, or DOCX documentation, maintain weekly contribution streaks, and trigger domain-routed Q&A notifications via WebSockets and magic-link expert emails.",
    flow: [
      "PDF / DOCX / Rich Text",
      "Cleaning & Stopword ETL",
      "TF-IDF + LogisticReg",
      "Conf < 0.45 → Groq LLM",
      "WebSocket Broadcast",
      "MySQL (11 ORM Tables)"
    ],
    highlights: [
      "Hybrid NLP classification: local TF-IDF + LogisticRegression across 15 domains, escalating low-confidence queries (<0.45) to Groq Llama 3.3 70B",
      "Intent-based search gateway distinguishing user lookups, topic queries & technical questions to notify domain experts",
      "Real-time WebSocket ConnectionManager (/ws/domain/{domain} & /ws/user/{id}) + signed itsdangerous magic-link replies",
      "Asyncio background scheduler tracking weekly 3-post streaks and synchronous pdfplumber / mammoth parsing"
    ],
    stack: ["Python", "FastAPI", "WebSockets", "MySQL", "SQLAlchemy", "scikit-learn", "Groq Llama 3.3", "pdfplumber"],
    architecture: {
      overview:
        "Monolithic high-throughput FastAPI server managing 11 MySQL ORM tables, real-time WebSocket rooms, document extraction pipelines, SMTP OTP auth, and an HTML5 Canvas avatar editor.",
      modules: [
        { path: "backend/main.py", desc: "Core 3,293-line API, WebSocket endpoints, asyncio weekly streak loop & static mounts" },
        { path: "backend/services/Classifier_service.py", desc: "TF-IDF + LogisticRegression 15-domain classifier with keyword tagging" },
        { path: "backend/services/Llm_providers.py", desc: "Groq Llama 3.3 70B escalation when local ML confidence drops below 0.45" },
        { path: "backend/services/Notification_service.py", desc: "WebSocket ConnectionManager + domain expert notification router" },
        { path: "database/DataBase_Design.py", desc: "11-table MySQL relational schema via SQLAlchemy ORM" }
      ],
      storage: "MySQL (hackinverse_1) with 11 relational tables; local image & document storage."
    }
  },
  {
    id: "sembot",
    index: "07",
    year: "2026",
    title: "SemBot / EduGuide AI",
    subtitle: "AI Academic Progress Tracker, Assessment Engine & Multimodal Tutor",
    status: "Hackathon Build",
    statusType: "shipped",
    categories: ["fullstack", "llm"],
    repoUrl: null,
    repoLabel: "First_JISCE_Hackthon",
    role: "Full-Stack & AI Engineer (1st JISCE Hackathon)",
    summary:
      "Built for the 1st JISCE Hackathon. Tracks subject confidence scores, semester GPA targets, and attendance alongside a KaTeX-rendered LLM study tutor featuring image/PDF context analysis and 15-question AI-graded assessments.",
    flow: [
      "GPA & Subject Scores",
      "PDF.js / Image Context",
      "OpenRouter Chat & Vision",
      "15-Q AI Test Grader",
      "MySQL Persistence",
      "KaTeX + Voice UI"
    ],
    highlights: [
      "Multimodal OpenRouter Chat & Vision injecting student confidence scores and GPA goals into every prompt",
      "15-question AI-generated Test Assessment mode with per-question grading and diagnostic evaluation reports",
      "Client-side PDF.js extraction, image attachment inspection, KaTeX math rendering & Web Speech voice dictation"
    ],
    stack: ["Python", "FastAPI", "SQLAlchemy", "MySQL", "OpenRouter LLM & Vision", "KaTeX", "PDF.js", "Vanilla JS"],
    architecture: {
      overview:
        "Decoupled Vanilla JS frontend persisting local session state and communicating over REST with a FastAPI + MySQL backend managing 5 relational tables.",
      modules: [
        { path: "main.py", desc: "FastAPI REST API handling onboarding, score/goal CRUD, multimodal chat & 15-Q grading" },
        { path: "DataBase_Models.py", desc: "SQLAlchemy models for Registered_Users, Score_Table, Goal_Table, Chat_History, Calender_Table" }
      ],
      storage: "MySQL relational database via SQLAlchemy ORM & PyMySQL."
    }
  },
  {
    id: "telusko-trac",
    index: "08",
    year: "2026",
    title: "Telusko Trac",
    subtitle: "Three-Tier Full-Stack Inventory Management Application",
    status: "Shipped · Public",
    statusType: "shipped",
    categories: ["fullstack"],
    repoUrl: "https://github.com/Subhankar803/My-First-Fast-API",
    repoLabel: "Subhankar803/My-First-Fast-API",
    role: "Full-Stack Developer",
    summary:
      "Clean three-tier CRUD system connecting a React 18 SPA to a FastAPI REST backend and MySQL database — separating Pydantic validation contracts, SQLAlchemy ORM models, and CORS-enabled API endpoints.",
    flow: [
      "React 18 SPA (Axios)",
      "CORS + FastAPI Router",
      "Pydantic Validation",
      "SQLAlchemy ORM",
      "MySQL Relational DB"
    ],
    highlights: [
      "Full RESTful CRUD endpoints (/products, /products/{id}) with automatic schema creation & sample seeding",
      "Interactive React 18 UI supporting live search/filter by ID, name, or description and column sorting",
      "Strict Pydantic v2 request/response contracts paired with PyMySQL database pooling"
    ],
    stack: ["Python", "FastAPI", "React 18", "Axios", "SQLAlchemy", "Pydantic", "MySQL"],
    architecture: {
      overview:
        "Classic three-tier client-server architecture isolating React UI state, FastAPI REST validation, and MySQL persistence.",
      modules: [
        { path: "FirstFastAPI.py", desc: "FastAPI entry app with CRUD endpoints and CORS middleware" },
        { path: "DataBase_Models.py", desc: "SQLAlchemy ORM Product table definition and auto-seeder" },
        { path: "models.py", desc: "Pydantic request/response validation schemas" },
        { path: "frontend/", desc: "React 18 SPA consuming the API via Axios" }
      ],
      storage: "MySQL (Fast_API) via SQLAlchemy ORM & PyMySQL."
    }
  }
];

const GITHUB_FOUNDATIONS = [
  {
    title: "E-Commerce-Site",
    lang: "Python · SQL",
    repoUrl: "https://github.com/Subhankar803/E-Commerce-Site",
    desc: "Python & SQL e-commerce backend prototype featuring stock inventory management, user login system, and live database inspection."
  },
  {
    title: "Hackthon-Management-System",
    lang: "HTML · CSS · JS · FastAPI Spec",
    repoUrl: "https://github.com/Subhankar803/Hackthon-Management-System",
    desc: "Role-based Mind Hackers task management system with Leader & Member dashboards, dark mode, and FastAPI/MySQL backend blueprint."
  },
  {
    title: "HTML_CSS_Project",
    lang: "HTML5 · CSS3 · 22 Commits",
    repoUrl: "https://github.com/Subhankar803/HTML_CSS_Project",
    desc: "Pure HTML5 & CSS3 Amazon homepage clone built from scratch (no JS/frameworks) with sticky navbar, search bar, hero banner & 8-card grid."
  },
  {
    title: "To_Do_List",
    lang: "Python · File Handling",
    repoUrl: "https://github.com/Subhankar803/To_Do_List",
    desc: "Beginner Python CLI daily-routine manager with persistent file handling, live task editing, and scheduled alarm alerts."
  }
];

const PIPELINE_BLUEPRINTS = {
  weather: {
    id: "weather",
    title: "Multi-Source Big Data Ingestion, Forensics & Truth-Scoring Pipeline",
    summary:
      "Verifies crowdsourced disaster reports against live meteorological telemetry, news corroboration, and computer-vision tamper checks before surfacing alerts.",
    nodes: [
      {
        step: "01. Ingestion Collectors",
        module: "app/ingestion/ & scheduler/run_collectors.py",
        detail:
          "BaseCollector adapters poll IMD District Nowcast RSS, OpenWeatherMap, Windy Point Forecast v2, GNews, and NewsData.io on a 300-second loop or admin trigger."
      },
      {
        step: "02. Media & Deepfake Forensics",
        module: "app/services/image_forensics.py",
        detail:
          "Runs perceptual hashing (imagehash), Error Level Analysis (ELA), 8-pixel VAE latent-grid periodicity autocorrelation, HSV heuristics, and EXIF/ICC validation."
      },
      {
        step: "03. ML Inference & Clustering",
        module: "app/ml/trained_model.py & duplicate_detector.py",
        detail:
          "Executes 4 pretrained scikit-learn models (TF-IDF disaster classifier, 13-feature weather classifier, 20-feature flood regressor, event classifier) + Haversine clustering."
      },
      {
        step: "04. 5-Signal Verification & Cache",
        module: "verification_engine.py & cache_service.py",
        detail:
          "Fuses atmospheric telemetry, IMD bulletin match, local cluster density, source trust tier, and news corroboration into a 2-tier Redis + disk JSON cache."
      }
    ]
  },
  rabbitt: {
    id: "rabbitt",
    title: "Automated Spreadsheet ETL, Parquet Cache & Grounded LLM BI Pipeline",
    summary:
      "Lets users upload messy CSV/Excel files and ask complex analytical questions backed by live Pandas execution — zero hallucinated numbers.",
    nodes: [
      {
        step: "01. Spreadsheet Cleaning & Schema",
        module: "backend/services/pandas_processor.py",
        detail:
          "Ingests .csv/.xlsx/.xls up to 25MB, strips whitespace, deduplicates rows, imputes nulls (median for numeric, mode/Unknown for categorical), and infers dates."
      },
      {
        step: "02. Hybrid MySQL + Parquet Cache",
        module: "backend/services/dataset_cache.py",
        detail:
          "Stores relational user/session/forecast metadata in MySQL while persisting cleaned analytical DataFrames as compressed Apache Parquet files via PyArrow."
      },
      {
        step: "03. Statistical & Forecast Engine",
        module: "analytics_engine.py & forecast_engine.py",
        detail:
          "Runs monthly resampling, z-score anomaly detection, period drop-driver attribution, and 1–24 period scikit-learn LinearRegression forecasts with R² confidence."
      },
      {
        step: "04. Multi-LLM Tool Calling",
        module: "backend/services/chat_engine.py",
        detail:
          "Orchestrates Groq, Gemini, Claude, OpenAI, xAI Grok, and OpenRouter with bound query_dataset tools returning grounded metrics and Chart.js specs."
      }
    ]
  },
  story: {
    id: "story",
    title: "Structured Narrative Fact Extraction, 128-Dim RAG & Contradiction Audit",
    summary:
      "Prevents long-form LLM co-writing from breaking canon by maintaining a verifiable, quote-backed Story Bible in PostgreSQL.",
    nodes: [
      {
        step: "01. Manuscript ETL & Chunking",
        module: "document_export.py & analysis_runner.py",
        detail:
          "Imports DOCX, PDF, TXT, or JSON manuscripts, clears stale chapter extractions on re-analysis, and dispatches structured prompts via Gemini model_adapter."
      },
      {
        step: "02. Schema-Validated Extraction",
        module: "backend/app/services/extractor.py",
        detail:
          "Extracts typed (entity, attribute, value, chapter, day, quote) facts and world rules into PostgreSQL 16 (pgvector) via SQLAlchemy 2.0."
      },
      {
        step: "03. Cosine Similarity Retrieval",
        module: "backend/app/services/retriever.py",
        detail:
          "Computes deterministic 128-dimensional hashing embeddings (simple_text_embedding) to retrieve relevant historical facts prior to consistency checking."
      },
      {
        step: "04. Continuity Audit & Voice Studio",
        module: "checker.py, generator.py & soundscape/",
        detail:
          "Flags contradictions across 4 categories side-by-side, audits 3 branching continuations, streams updates via WebSockets & mixes edge-tts + ambient audio."
      }
    ]
  }
};

const JOURNEY_STEPS = [
  {
    num: 1,
    side: "left",
    title: "Full-Stack & Geospatial AI Systems",
    period: "Late 2026 — Present · Active Builds",
    desc: "Architecting Developer's World (3,293-line FastAPI + WebSocket community with TF-IDF/Groq hybrid classification) and JournAI (PostGIS, FAISS vector search, OSRM routing & Twilio SOS)."
  },
  {
    num: 2,
    side: "right",
    title: "Hackathon Win · Story Wave & SkillProof",
    period: "2026 · Team Zig Zag & Weather Xpose",
    desc: "1× Hackathon Winner with Team Zig Zag — co-built Story Wave (Gemini continuity RAG + WebSockets) and SkillProof (Claude skill matching), plus Weather Xpose (4 sklearn models & Redis 2-tier cache)."
  },
  {
    num: 3,
    side: "left",
    title: "Crazy Build 2026 Hackathon",
    period: "2026 · JISCE Coding Club (Team Alu Posto)",
    desc: "Engineered Talking Rabbitt — a conversational AI Business Intelligence dashboard with Pandas ETL, Apache Parquet caching, multi-LLM tool calling, and linear regression forecasting."
  },
  {
    num: 4,
    side: "right",
    title: "1st JISCE Hackathon",
    period: "2026 · JIS College of Engineering",
    desc: "Built SemBot / EduGuide AI — an academic progress tracker and multimodal OpenRouter study tutor featuring PDF.js context extraction, KaTeX math, and 15-question AI-graded tests."
  },
  {
    num: 5,
    side: "left",
    title: "Backend & Data Science Foundations",
    period: "2024 — 2026 · JISCE & Self-Driven Labs",
    desc: "Progressed from HTML/CSS (22-commit Amazon clone) and Python CLI tools into three-tier FastAPI + React + MySQL systems (Telusko Trac) alongside 26+ data science & statistics notebooks."
  }
];

const CREDENTIALS = [
  {
    icon: "sparkles",
    title: "GenAI-Powered Data Analytics",
    issuer: "Tata iQ Certification",
    desc: "Applied generative AI workflows for exploratory data analysis, anomaly interpretation, and executive insight synthesis."
  },
  {
    icon: "chart",
    title: "Data Visualization Simulation",
    issuer: "Tata Forage Program",
    desc: "Designed clear, decision-ready visual storytelling and executive metrics dashboards from complex operational datasets."
  },
  {
    icon: "analytics",
    title: "Data Analysis & Statistical Foundations",
    issuer: "NumPy · Pandas · SciPy · Matplotlib · Seaborn",
    desc: "Built 26+ analytical notebooks covering Hypothesis Testing (Z, T, Chi-Square), Central Limit Theorem, correlation & EDA."
  },
  {
    icon: "git",
    title: "GitHub Pull Shark (×2)",
    issuer: "Open-Source & Team Pull Requests",
    desc: "Awarded Pull Shark ×2, Quickdraw, and YOLO achievements across 323+ contributions and multi-contributor team repositories."
  },
  {
    icon: "trophy",
    title: "1× Hackathon Winner · Team Zig Zag",
    issuer: "Crazy Build 2026 & JISCE Hackathons",
    desc: "Won with Team Zig Zag and shipped multiple production-structured AI builds including Talking Rabbitt and SemBot."
  },
  {
    icon: "code",
    title: "6+ LLM Provider Orchestration",
    issuer: "Production Failover & Tool-Calling",
    desc: "Implemented unified adapters across Groq, Google Gemini, Anthropic Claude, OpenAI, xAI Grok, and OpenRouter."
  }
];
