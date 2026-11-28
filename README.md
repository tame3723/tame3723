# Tanishk Sharma · Personal Portfolio & Engineering Repertory

[![Live Portfolio](https://img.shields.io/badge/Portfolio-tame3723.github.io-06B6D4?style=for-the-badge&logo=googlechrome&logoColor=white)](https://tame3723.github.io)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Tanishk_Sharma-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/tanishk-sharma-235a89324/)
[![GitHub](https://img.shields.io/badge/GitHub-tame3723-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/tame3723)
[![Status](https://img.shields.io/badge/Status-Open_for_2026/27_Roles-10B981?style=for-the-badge)](mailto:tame3723@gmail.com)

> An editorial, motion-led data science and systems engineering portfolio built with **React 18**, **TypeScript**, **Three.js / React Three Fiber**, **Tailwind CSS**, and **Lenis smooth scrolling**.

---

## 👨‍💻 About Me

I am a Computer Science & Engineering undergraduate specializing in **Data Science** at the **University of Petroleum and Energy Studies (UPES), Dehradun**, alongside a minor in **Aerospace Engineering** (Current CGPA: **8.72 / 10.0**).

My engineering philosophy emphasizes **depth over collection**: architecting reliable, grounded software systems that transform complex data into transparent, predictable decision intelligence. My technical experience spans:

* **Applied Machine Learning & AI**: Training production-oriented gradient-boosted ensembles (XGBoost, CatBoost, LightGBM), natural language processing pipelines across 1.3M+ records, and multi-model LLM failover orchestration.
* **Full-Stack & Speech Systems**: Building offline-ready Progressive Web Apps (PWAs), low-latency vernacular speech intake engines (Garhwali, Kumaoni, Hindi), and responsive web architectures in React 18 & TypeScript.
* **Mission-Critical Utility Backend**: Engineering relational database schemas, RESTful APIs, and Role-Based Access Control (RBAC) during my industrial internship at **Uttarakhand Power Corporation Limited (UPCL)**.
* **Aerospace & Computational Foundations**: Exploring computational aerodynamics, mathematical modeling, and RC aircraft systems through my aerospace minor.

---

## 🌟 Flagship Systems

### 1. [VIVEKA · Himalayan Decision Intelligence Platform](https://viveka-khaki.vercel.app)
*Dual-Engine Platform · Farmer PWA & AI Research Monograph*
* **Core Problem**: Over 50% of mountain naulas (springs) across Uttarakhand are drying up, while plains-centric agricultural advice and unguided LLMs hallucinate wheat practices unsuited for steep terraced hillsides.
* **Subsystem A (Kisan Mobile PWA)**: 1-tap installable PWA with offline query caching (`sw.js`), vernacular Web Speech engine with phonetic dialect adapter (`dialect_adapter.py`) supporting Garhwali, Kumaoni, and Hindi, live DEM altitude geocoding, and Open-Meteo 72h precipitation alerts.
* **Subsystem B (Shodh Research Monograph)**: 4-quadrant epistemic evidence sorting (Supporting, Conflicting, Contextual, Unknowns), 5-stage decision simulator, Panchayat field governance review suite, and Recharts analytics across 58 verified records and 21 scientific sources.
* **Cloud Architecture**: FastAPI backend with Pydantic V2 validation, multi-LLM failover (Groq LLaMA-3.3-70B → Gemini Flash Lite → OpenRouter → DB fallback), and Supabase Cloud PostgreSQL.
* **Commendation**: Demonstrated at the **UPES AI4SDG NAVONMESA Conference** before university leadership and faculty.

### 2. [EduPredict AI · Student Performance Analytics](https://edupredict2-3clbvophq-tanishk-sharmas-projects-37b4ba4c.vercel.app/)
*Machine Learning · Full-Stack Predictive System*
* Built an end-to-end academic trajectory forecasting platform utilizing weighted voting ensembles (XGBoost, CatBoost, LightGBM).
* Features interactive architecture inspection, cognitive-behavioral feature analysis, sub-85ms API inference, and personalized roadmap recommendations.

### 3. UUDMS · Unified Directory Management System (UPCL)
*Enterprise Infrastructure · State Power Utility*
* Co-developed a centralized web application replacing department-wise Excel records across the state power corporation (Django, DRF, SQLite, Bootstrap).
* Owned database models, REST APIs, granular Role-Based Access Control (RBAC), and automated Excel/PDF report generation modules.

### 4. [Algorithm Performance Analyzer](https://tame3723.github.io/algo-analyzer/)
*Algorithms · Computational Profiling*
* In-browser benchmark suite executing and comparing 15+ sorting and searching algorithms across dynamic datasets (100 to 100,000 elements) with microsecond runtime timing and memory profiling.

### 5. [Graph Coloring Laboratory](https://tame3723.github.io/Graphcoloring/)
*Discrete Mathematics · Heuristic Optimization*
* Interactive visual simulator demonstrating NP-complete graph coloring heuristics (Welsh-Powell, Backtracking) across dynamic force-directed node positioning.

### 6. TechSphere Analytics
*Large-Scale Data Science & NLP*
* Analyzed 1.34M+ job postings using Python, Pandas, and rule-based NLP to extract industry skill demand trajectories and CS role competencies across 7 core specializations.

---

## 🛠️ Technical Competencies

| Domain | Proficiencies & Technologies |
| :--- | :--- |
| **Languages** | Python, SQL, R, Java, C, TypeScript, JavaScript |
| **Data Science & Analytics** | Pandas, NumPy, Exploratory Data Analysis (EDA), Statistical Modeling, Feature Engineering, Excel |
| **Machine Learning & AI** | Scikit-Learn, XGBoost, CatBoost, LightGBM, NLP, Retrieval-Based AI, Multi-LLM Failover, Agentic AI |
| **Data Visualization & BI** | Power BI, Tableau, Matplotlib, Seaborn, Recharts, Interactive Canvas |
| **Web & API Engineering** | React 18, TypeScript, FastAPI, Django, Django REST Framework, Flask, PWA, Web Speech API, Tailwind CSS, Vite |
| **Databases & Cloud** | PostgreSQL (Supabase), SQLite, MySQL, MongoDB, SQLAlchemy ORM, Role-Based Access Control (RBAC) |
| **Leadership & Soft Skills** | Problem Solving, Adaptability & Agility, Decisiveness, Team Leadership, Conflict De-escalation (CPD Certified) |

---

## 📜 Verified Honors & Certifications

* **AI4SDG NAVONMESA** · National Agentic AI Innovation Programme Certificate of Achievement (UPES & HILL)
* **Handling Difficult Conversations** · FutureLearn & PACKT (*CPD Certified Workplace Communication*)
* **Python Specialist Certification** · Kaggle (Alexis Cook & Colin Morris)
* **Intro to Machine Learning** · Kaggle (Alexis Cook & Dan Becker)
* **USERC Academic Achievement Recognition** · Uttarakhand Science Education & Research Centre
* **SEC Top 5 Rank Academic Distinction** · UPES Student Engineering Chapter
* **SEG UPES Core Committee** · Society of Exploration Geophysicists Student Chapter

---

## 💻 Local Development Setup

To run this portfolio locally on your machine:

```bash
# Clone the repository
git clone https://github.com/tame3723/tame3723.git
cd tame3723

# Install dependencies
npm install

# Start local Vite development server
npm run dev
```

### Production Build & Linting

```bash
# Run ESLint validation
npm run lint

# Compile production TypeScript bundle
npm run build

# Preview production build locally
npm run preview
```

---

## 📬 Contact & Connect

* **Portfolio**: [tame3723.github.io](https://tame3723.github.io)
* **Email**: [tame3723@gmail.com](mailto:tame3723@gmail.com)
* **LinkedIn**: [linkedin.com/in/tanishk-sharma-235a89324](https://www.linkedin.com/in/tanishk-sharma-235a89324/)
* **Location**: Dehradun, Uttarakhand, India
