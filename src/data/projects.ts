import { IProject } from './types';

export const projectsData: IProject[] = [
  {
    id: "viveka",
    name: "VIVEKA · Himalayan Decision Intelligence Platform",
    category: "Flagship Dual-System Platform · Farmer PWA & AI Research Monograph",
    shortDescription: "An evidence-grounded agro-ecological decision intelligence platform for Himalayan Uttarakhand, featuring an offline-ready Kisan PWA with vernacular speech recognition (Garhwali/Kumaoni/Hindi) and an institutional Shodh Monograph portal backed by Cloud PostgreSQL.",
    tags: ["React 18", "TypeScript", "PWA & Service Worker", "Web Speech API", "FastAPI", "Supabase PostgreSQL", "Multi-LLM Failover", "Open-Meteo API", "Recharts"],
    githubUrl: "https://github.com/tame3723/viveka",
    liveUrl: "https://viveka-khaki.vercel.app",
    featured: true,
    problem: "Over 50% of perennial springs and traditional stone naulas across the Indian Himalayan Region are drying or seasonal, threatening drinking water for 60% of mountain households. Agricultural extension is hours away down in the valley, while generic online advice and LLMs hallucinate plains-farming methods unsuited for steep rainfed terraced hillsides.",
    motivation: "Connecting generational Himalayan agro-ecological wisdom (such as traditional Barahnaja polyculture and sacred naula hydrogeology) with peer-reviewed research (NITI Aayog, ICAR-VPKAS, CGWB) in local Pahari dialects without AI hallucinations or server failures. Commended at the UPES AI4SDG National Conference.",
    solution: "Engineered a dual-engine production platform deployed on Vercel: (1) The Kisan Mobile App — an offline-ready PWA with 1-tap installation, vernacular Web Speech engine with phonetic dialect adapter (Garhwali, Kumaoni, Mahasuvi, Hindi), live DEM altitude geocoding, and Open-Meteo 72h precipitation alerts; (2) The Shodh Research Monograph Portal — an evidence-backed explorer featuring 4-quadrant epistemic sorting (Supporting, Conflicting, Contextual, Unknowns), a 5-stage decision simulator, Panchayat field governance review, and Recharts analytics; (3) FastAPI cloud backend with multi-LLM failover (Groq LLaMA-3.3-70B -> Gemini Flash Lite -> OpenRouter -> DB fallback) and Supabase Cloud PostgreSQL with connection pooling.",
    challenges: [
      "Vernacular Speech Resilience: In-browser speech dropped on long utterances and mis-transcribed accented Pahari words into phonetic Devanagari English (e.g. 'बट क्रॉप शुड आई सो'). Engineered single-shot audio recovery and G2P dialect normalization in dialect_adapter.py to map regional idioms directly to search terms.",
      "Serverless Database Connection Pool Exhaustion: Rapid container cycling on Vercel quickly saturated Supabase connection limits. Resolved by sanitizing connection URLs, stripping Prisma parameters, and configuring SQLAlchemy connection pooling alongside a dual-driver bridge (psycopg2-binary + pure-Python).",
      "Deterministic Fallback De-biasing: AI timeout fallbacks initially defaulted to hybrid rice warnings regardless of season. Refactored parameter extraction to recognize joint rabi crops (peas, garlic, winter wheat) with authentic seasonal mountain guidance.",
      "Cross-Domain Contamination & Coordinate Stripping: Implemented keyword-based domain scoping (Water, Agriculture, Ecology) to prevent cross-topic interference, and enforced automatic GPS coordinate stripping to broad regional labels to protect sacred springs."
    ],
    results: [
      { metricName: "Curated Knowledge Records", metricValue: "58 Curated Records" },
      { metricName: "Scientific Literature Citations", metricValue: "21 Institutional Sources" },
      { metricName: "Dialects Supported", metricValue: "Garhwali, Kumaoni, Mahasuvi, Hindi" },
      { metricName: "Inference & Search Latency", metricValue: "< 55ms DB / ~1s Groq LLaMA" },
      { metricName: "Offline Persistence", metricValue: "20 Queries in Service Worker" },
      { metricName: "Automated Test Suite", metricValue: "117 Unit & Integration Tests Passing" }
    ],
    lessonsLearned: "Mastered the integration of low-latency vernacular speech recognition, serverless cloud relational database pooling, and ethical AI prompt guardrails. Proved that effective rural decision support doesn't require expensive unguided LLMs, but rather grounded retrieval with transparent source citations.",
    futureImprovements: "Package the application with an embedded WebAssembly speech model (Whisper.tflite) for zero-connectivity offline voice intake, and expand the curated knowledge base to high-altitude cold-desert pastoralist ecosystems (Bhotia & Spiti)."
  },
  {
    id: "uudms",
    name: "UUDMS · State Power Utility Management System",
    category: "Enterprise Infrastructure · Uttarakhand Power Corporation Limited (UPCL)",
    shortDescription: "A structured, database-backed enterprise utility data management system engineered during my technical internship at Uttarakhand Power Corporation Limited (UPCL), supporting RTDAS substation telemetry and role-based access control.",
    tags: ["Database Architecture", "SQL", "Role-Based Access Control (RBAC)", "Enterprise Systems", "Substation Telemetry", "UPCL"],
    featured: false,
    isConfidential: true,
    confidentialityNote: "Developed as an official technical internship project within Uttarakhand Power Corporation Limited (UPCL). Source code and internal operational data are confidential under state utility security policies. Verified by official UPCL Internship Certificate.",
    problem: "State power distribution networks manage thousands of feeder lines, RTDAS automated substations, and smart-metering telemetries across complex mountainous terrain, requiring strict role partitioning, zero query deadlocks, and standardized audit logs.",
    motivation: "Translating state utility operational protocols into structured software workflows to streamline information management, substation maintenance scheduling, and executive search retrieval.",
    solution: "Designed the relational architecture and core schema for UUDMS, incorporating role-based access control (RBAC), indexed data query pipelines, and structured schemas informed by UPCL technical workflows and SCADA/RTDAS integration specifications.",
    challenges: [
      "Designing relational query structures capable of handling high-volume operational telemetry records without table locks.",
      "Adhering to strict enterprise security standards and role-partitioned data access protocols across different departmental tiers."
    ],
    results: [
      { metricName: "Host Organization", metricValue: "Uttarakhand Power Corp Ltd (UPCL)" },
      { metricName: "System Focus", metricValue: "Utility Data & RTDAS Workflows" },
      { metricName: "Access Security", metricValue: "Role-Based Access Control (RBAC)" },
      { metricName: "Verification Status", metricValue: "Official UPCL Certificate Signed" }
    ],
    lessonsLearned: "Acquired real-world perspective on mission-critical state infrastructure, enterprise database modeling, compliance, and the software engineering rigors required in public sector utilities.",
    futureImprovements: "Researching automated anomaly detection algorithms for grid-load discrepancies in smart metering streams."
  },
  {
    id: "techsphere-analytics",
    name: "TechSphere Analytics · 1.34M Postings Engine",
    category: "Large-Scale Data Engineering · NLP Intelligence Pipeline",
    shortDescription: "A large-scale data science and NLP intelligence pipeline analyzing 1.34M+ job postings to discover technology demand patterns, domain competencies, and market hiring trajectories.",
    tags: ["Python", "Pandas", "NumPy", "NLP", "Data Analytics", "EDA", "Statistical Modeling"],
    githubUrl: "https://github.com/tame3723",
    featured: false,
    problem: "Fast-evolving industry skill requirements create an informational asymmetry for engineering students, making curriculum alignment to real job market requirements difficult without broad empirical data.",
    motivation: "Building an automated NLP parsing pipeline across millions of real job postings extracts ground-truth industry demand signals without survey bias or manual sampling errors.",
    solution: "Constructed structured tokenization, regex normalization, and entity extraction models across 7 core computer science domains. Cleaned and parsed 1,338,988 records with memory-bounded chunk processing into clear, actionable intelligence graphs.",
    challenges: [
      "Efficiently executing memory-bounded chunked data ingestion for 1.34M+ unstructured text records using vectorized Pandas and NumPy operations.",
      "Developing synonym maps and disambiguation filters to eliminate false-positive skill keywords."
    ],
    results: [
      { metricName: "Dataset Ingested", metricValue: "1,338,988 records" },
      { metricName: "CS Roles Isolated", metricValue: "38,290 positions" },
      { metricName: "Tech Domains", metricValue: "7 CS Specializations" }
    ],
    lessonsLearned: "Gained hands-on mastery in processing large tabular datasets with vectorization in NumPy/Pandas, handling noisy text corpora, and communicating data findings with precision.",
    futureImprovements: "Deploy a continuous pipeline that streams daily postings via automated crawlers and generates rolling 30-day skill trend forecasts."
  },
  {
    id: "graph-coloring-lab",
    name: "Graph Coloring Laboratory",
    category: "Discrete Computing · Heuristic Graph Optimization",
    shortDescription: "An interactive visualizer implementing and demonstrating heuristic graph-coloring algorithms (Welsh-Powell, Backtracking) across customizable network topologies and compiler register allocation mapping.",
    tags: ["React", "TypeScript", "D3.js", "Graph Theory", "Algorithms", "Register Allocation"],
    githubUrl: "https://github.com/tame3723/Graphcoloring",
    liveUrl: "https://tame3723.github.io/Graphcoloring/",
    featured: false,
    problem: "Graph coloring is an NP-complete problem whose heuristic step-by-step state transitions and real-world compiler register allocation applications are hard to grasp through static mathematical formulas alone.",
    motivation: "Interactive visual simulation of vertex traversal, degree calculations, and chromatic number discovery helps bridge discrete mathematics theory and software engineering.",
    solution: "Built a responsive interactive React/TypeScript laboratory allowing users to construct topological graphs, configure adjacency matrices, step through chromatic assignments in real-time, and observe greedy color choices.",
    challenges: [
      "Designing dynamic force-directed node positioning that remains stable during algorithmic step transitions.",
      "Implementing clean step-by-step backtrack state visualization with pause/resume controls."
    ],
    results: [
      { metricName: "Heuristic Models", metricValue: "Welsh-Powell & Backtracking" },
      { metricName: "Interactive Canvas", metricValue: "Dynamic node placement" },
      { metricName: "Educational Insights", metricValue: "Step-by-step state inspection" },
      { metricName: "Deployment", metricValue: "Live GitHub Pages Demo" }
    ],
    lessonsLearned: "Strengthened my understanding of discrete mathematics, graph traversal algorithms, adjacency representation, and interactive SVG/D3 rendering in React.",
    futureImprovements: "Add greedy DSatur algorithm and export capability for network routing frequency assignment simulations."
  },
  {
    id: "nexuschat",
    name: "NexusChat · Multi-Room Java Chat System",
    category: "Distributed Systems · Java Sockets & MySQL",
    shortDescription: "A multi-user real-time desktop chat application co-built with Java 17, Swing, TCP Object Streams, and MySQL—supporting concurrent rooms, private /msg DMs, dynamic room creation (/create), hashed login, and persistent history.",
    tags: ["Java 17", "Java Swing", "TCP Sockets", "MySQL 8.0", "JDBC", "Multi-Threading", "Hashed Auth"],
    githubUrl: "https://github.com/dev-tanishq12/NexusChat-Distributed-Chat-System",
    liveUrl: "https://nexus-chat-snowy-kappa.vercel.app/",
    featured: false,
    problem: "Conventional messaging tools depend on external cloud servers and limit local customization for classrooms or closed groups. Building a self-hosted real-time chat system requires safely multiplexing concurrent TCP client threads, routing room vs private messages accurately, and persisting history in a relational database.",
    motivation: "Built as a 4-member UPES Object-Oriented Programming (CSEG1044) team project alongside Tanishq Arya, Aarav Narang, and Ajeet Chhabra (supervised by Prof. Riya Sharma) to unify multi-threaded socket networking, custom Swing UI rendering, and normalized MySQL persistence.",
    solution: "Structured across four core modules: a Login Module handling MySQL-backed authentication with PasswordUtils hashing; a custom borderless Java Swing GUI (JSplitPane, StyledDocument JTextPane, deterministic user bubble colors, 4×5 emoji picker); a multi-threaded Server spawning per-client ClientHandler threads with ConcurrentHashMap.newKeySet() room synchronization; and a JDBC DatabaseManager persisting users, chat_rooms, private_chats, room_members, and indexed messages.",
    challenges: [
      "Synchronizing multi-room broadcasts across concurrent ClientHandler threads via thread-safe ConcurrentHashMap sets without message interleaving or dropped updates.",
      "Handling clean client disconnect detection so online room rosters update immediately without destabilizing active server threads.",
      "Designing indexed MySQL 8.0 tables for mixed room broadcasts, /msg direct messages, and system events over JDBC."
    ],
    results: [
      { metricName: "Modular Architecture", metricValue: "4 Core Modules" },
      { metricName: "Database Design", metricValue: "5 Indexed MySQL Tables" },
      { metricName: "Transport Protocol", metricValue: "TCP Sockets + ObjectStream" },
      { metricName: "Academic Course", metricValue: "UPES CSEG1044 (May 2026)" }
    ],
    lessonsLearned: "Strengthened practical mastery of multi-threaded Java socket programming, synchronized server state, JDBC persistence, and Git feature-branch collaboration across a 4-engineer team.",
    futureImprovements: "Add TLS socket encryption for end-to-end transport security, chunked binary file transfers, and read-receipt synchronization across rooms."
  }
];
