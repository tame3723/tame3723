import { IProject } from './types';

export const projectsData: IProject[] = [
  {
    id: "viveka",
    name: "VIVEKA · Himalayan Decision Intelligence Platform",
    category: "Dual-Engine Platform · Farmer PWA & AI Research Monograph",
    shortDescription: "An evidence-grounded agro-ecological decision intelligence platform for Himalayan Uttarakhand, featuring an offline-ready Kisan PWA with vernacular speech recognition (Garhwali/Kumaoni/Hindi) and an institutional Shodh Monograph portal backed by Cloud PostgreSQL.",
    tags: ["React 18", "TypeScript", "PWA & Service Worker", "Web Speech API", "FastAPI", "Supabase PostgreSQL", "Multi-LLM Failover", "Open-Meteo API", "Recharts"],
    githubUrl: "https://github.com/tame3723/viveka",
    liveUrl: "https://viveka-khaki.vercel.app",
    featured: true,
    problem: "Over 50% of perennial springs and traditional stone naulas across the Indian Himalayan Region are drying or seasonal, threatening drinking water for 60% of mountain households. Agricultural extension is hours away down in the valley, while generic online advice and LLMs hallucinate plains-farming methods unsuited for steep rainfed terraced hillsides.",
    motivation: "Connecting generational Himalayan agro-ecological wisdom (such as traditional Barahnaja polyculture and sacred naula hydrogeology) with peer-reviewed research (NITI Aayog, ICAR-VPKAS, CGWB) in local Pahari dialects without AI hallucinations or server failures.",
    solution: "Engineered a dual-engine production platform deployed on Vercel: (1) The Kisan Mobile App — an offline-ready PWA with 1-tap installation, vernacular Web Speech engine with phonetic dialect adapter (Garhwali, Kumaoni, Mahasuvi, Hindi), live DEM altitude geocoding, and Open-Meteo 72h precipitation alerts; (2) The Shodh Research Monograph Portal — an evidence-backed explorer featuring 4-quadrant epistemic sorting (Supporting, Conflicting, Contextual, Unknowns), a 5-stage decision simulator, Panchayat field governance review, and Recharts analytics; (3) FastAPI cloud backend with multi-LLM failover (Groq LLaMA-3.3-70B -> Gemini Flash Lite -> OpenRouter -> DB fallback) and Supabase Cloud PostgreSQL with serverless connection pooling.",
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
    id: "edupredict-ai",
    name: "EduPredict AI",
    category: "Machine Learning · Full-Stack System",
    shortDescription: "An end-to-end predictive analytics platform forecasting academic trajectories using multi-model ML ensembles (XGBoost, CatBoost, LightGBM) with cognitive-behavioral feature analysis.",
    tags: ["Python", "XGBoost", "CatBoost", "LightGBM", "Flask", "React", "TypeScript"],
    githubUrl: "https://github.com/tame3723/Edupredict",
    liveUrl: "https://edupredict2-3clbvophq-tanishk-sharmas-projects-37b4ba4c.vercel.app/",
    featured: true,
    problem: "Early detection of academic distress is traditionally reactive, missing critical early-semester signals in study habits, attendance trends, and cognitive engagement patterns.",
    motivation: "Equipping students and mentors with probabilistic trajectory modeling enables proactive interventions and personalized academic roadmap recommendations.",
    solution: "Trained and benchmarked multi-model ensemble architectures (XGBoost, CatBoost, LightGBM) to forecast grades with high precision. Built a responsive React/TypeScript frontend and Flask API to deliver instantaneous predictions and explainable feature importances.",
    challenges: [
      "Mitigating class imbalance across heterogeneous student demographic and behavioral records.",
      "Optimizing inference latency to sub-100ms within a lightweight cloud-hosted Flask microservice."
    ],
    results: [
      { metricName: "Model Architecture", metricValue: "XGBoost + CatBoost + LightGBM" },
      { metricName: "Inference Latency", metricValue: "< 85ms on API" },
      { metricName: "Deployment", metricValue: "Vercel + Cloud API" }
    ],
    lessonsLearned: "Bridged the gap between data science model training and production full-stack engineering, managing API contract schemas, CORS, and responsive client state.",
    futureImprovements: "Integrate SHAP (SHapley Additive exPlanations) for interactive visual explanation of individual risk factors directly on the dashboard."
  },
  {
    id: "algorithm-performance-analyzer",
    name: "Algorithm Performance Analyzer",
    category: "Algorithms · Computational Profiling",
    shortDescription: "An interactive benchmark and visualization suite executing and comparing 15+ sorting & searching algorithms with microsecond runtime timing and memory consumption analysis.",
    tags: ["JavaScript", "Data Structures", "Algorithms", "Benchmarking", "Visualization"],
    githubUrl: "https://github.com/tame3723/algo-analyzer",
    liveUrl: "https://tame3723.github.io/algo-analyzer/",
    featured: false,
    problem: "Theoretical Big-O notation often masks hardware realities such as cache locality, branch prediction, and memory allocation overhead during real execution.",
    motivation: "A live empirical testing suite enables developers and computer science learners to observe how algorithmic complexity curves actually scale on hardware.",
    solution: "Engineered an in-browser modular benchmarking runner that executes 15+ classic and modern algorithms across dynamically generated arrays (100 to 100,000 items), charting runtime metrics and memory footprints.",
    challenges: [
      "Ensuring timer consistency and preventing CPU throttling from skewing comparative micro-benchmarks.",
      "Designing responsive non-blocking visual playback for worst-case algorithmic iterations."
    ],
    results: [
      { metricName: "Algorithms Supported", metricValue: "15+ Sorting & Searching" },
      { metricName: "Array Scaling", metricValue: "100 to 100,000 items" },
      { metricName: "Profiling Metrics", metricValue: "Runtime (μs) & Operations" }
    ],
    lessonsLearned: "Deepened intuition for algorithmic efficiency, non-linear computational scaling, and optimizing JavaScript execution loops for high-frequency measurements.",
    futureImprovements: "Add multi-threaded Web Workers support to benchmark heavy parallel sorting implementations without UI frame drops."
  },
  {
    id: "graph-coloring-lab",
    name: "Graph Coloring Lab",
    category: "Graph Theory · Heuristic Optimization",
    shortDescription: "An interactive visualizer implementing and demonstrating heuristic graph-coloring algorithms (Welsh-Powell, Backtracking) across customizable network topologies.",
    tags: ["React", "TypeScript", "D3.js", "Graph Theory", "Algorithms"],
    githubUrl: "https://github.com/tame3723/Graphcoloring",
    liveUrl: "https://tame3723.github.io/Graphcoloring/",
    featured: false,
    problem: "Graph coloring is an NP-complete problem whose heuristic step-by-step state transitions are hard to grasp through static mathematical formulas alone.",
    motivation: "Interactive visual simulation of vertex traversal, degree calculations, and chromatic number discovery helps bridge discrete mathematics theory and software engineering.",
    solution: "Built a responsive interactive React/TypeScript laboratory allowing users to construct topological graphs, configure adjacency matrices, and step through chromatic assignments in real-time.",
    challenges: [
      "Designing dynamic force-directed node positioning that remains stable during algorithmic step transitions.",
      "Implementing clean step-by-step backtrack state visualization with pause/resume controls."
    ],
    results: [
      { metricName: "Heuristic Models", metricValue: "Welsh-Powell & Backtracking" },
      { metricName: "Interactive Canvas", metricValue: "Dynamic node placement" },
      { metricName: "Educational Insights", metricValue: "Step-by-step state inspection" }
    ],
    lessonsLearned: "Strengthened my understanding of discrete mathematics, graph traversal algorithms, adjacency representation, and interactive SVG/D3 rendering in React.",
    futureImprovements: "Add greedy DSatur algorithm and export capability for network routing frequency assignment simulations."
  },
  {
    id: "uudms",
    name: "UUDMS",
    category: "Enterprise Systems · State Utility",
    shortDescription: "A structured, database-backed enterprise utility data management system built during my technical internship at Uttarakhand Power Corporation Limited (UPCL).",
    tags: ["Database Architecture", "SQL", "Role-Based Access", "Enterprise Software", "Smart Metering"],
    featured: false,
    isConfidential: true,
    confidentialityNote: "Developed as an internship project within UPCL. Source code and internal datasets are protected under government utility confidentiality policies.",
    problem: "State power utility infrastructure requires organized data pipelines and strict role-based access to manage complex grid, billing, and smart-metering operational records.",
    motivation: "Translating state utility operational protocols into structured software workflows to streamline information management and search retrieval.",
    solution: "Designed the architecture and core schema for UUDMS, incorporating role-based access control (RBAC), indexed data query pipelines, and structured schemas informed by UPCL technical workflows.",
    challenges: [
      "Designing query structures capable of handling high-volume operational telemetry records.",
      "Adhering to strict enterprise security standards and role-partitioned data access protocols."
    ],
    results: [
      { metricName: "Host Organization", metricValue: "Uttarakhand Power Corp Ltd (UPCL)" },
      { metricName: "System Focus", metricValue: "Utility Data & RTDAS workflows" },
      { metricName: "Access Security", metricValue: "Role-Based Access Control (RBAC)" }
    ],
    lessonsLearned: "Acquired real-world perspective on mission-critical state infrastructure, enterprise database modeling, compliance, and the software engineering rigors required in public sector utilities.",
    futureImprovements: "Researching automated anomaly detection algorithms for grid-load discrepancies in smart metering streams."
  },
  {
    id: "techsphere-analytics",
    name: "TechSphere Analytics",
    category: "Large-Scale Data Analysis · NLP",
    shortDescription: "A large-scale data science and NLP intelligence pipeline analyzing 1.34M+ job postings to discover technology demand patterns, domain competencies, and market hiring trajectories.",
    tags: ["Python", "Pandas", "NumPy", "NLP", "Data Analytics", "EDA"],
    githubUrl: "https://github.com/tame3723",
    featured: false,
    archived: true,
    problem: "Fast-evolving industry skill requirements create an informational asymmetry for engineering students, making curriculum alignment to real job requirements difficult.",
    motivation: "Building an automated NLP parsing pipeline across millions of real job postings extracts ground-truth industry demand signals without survey bias.",
    solution: "Constructed structured tokenization and entity extraction models across 7 core CS domains. Cleaned and parsed 1.34M+ records into clear, actionable intelligence graphs.",
    challenges: [
      "Efficiently executing memory-bounded chunked data ingestion for 1.34M+ unstructured text records.",
      "Developing synonym maps and disambiguation filters to eliminate false-positive skill keywords."
    ],
    results: [
      { metricName: "Dataset Ingested", metricValue: "1,338,988 records" },
      { metricName: "CS Roles Isolated", metricValue: "38,290 positions" },
      { metricName: "Tech Domains", metricValue: "7 CS specializations" }
    ],
    lessonsLearned: "Gained hands-on mastery in processing large tabular datasets with vectorization in NumPy/Pandas, handling noisy text corpora, and communicating data findings with precision.",
    futureImprovements: "Deploy a continuous pipeline that streams daily postings via automated crawlers and generates rolling 30-day skill trend forecasts."
  }
];
