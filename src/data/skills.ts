import { ISkillGroup, IContactInfo } from './types';

export const skillsData: ISkillGroup[] = [
  {
    category: "Programming & Core Languages",
    skills: ["Python", "SQL", "R", "Java", "C", "TypeScript", "JavaScript"],
    certificate: {
      name: "Python Specialist Certification",
      fileUrl: "./assets/certificates/Tanishk Sharma - Python.png",
      issuer: "Kaggle / Certified Python Specialist"
    }
  },
  {
    category: "Data Science & Analytics",
    skills: ["Pandas", "NumPy", "Exploratory Data Analysis (EDA)", "Statistical Modeling", "Data Cleaning & Wrangling", "Feature Engineering", "Data Transformation", "Microsoft Excel"]
  },
  {
    category: "Machine Learning & AI",
    skills: ["Scikit-Learn", "Ensemble Models (XGBoost, CatBoost, LightGBM)", "Natural Language Processing (NLP)", "Model Evaluation & Hyperparameter Tuning", "Regression & Classification", "Retrieval-Based AI", "Agentic AI (Antigravity)"],
    certificate: {
      name: "Intro to Machine Learning",
      fileUrl: "./assets/certificates/Tanishk Sharma - Intro to Machine Learning.png",
      issuer: "Kaggle / Machine Learning Foundations"
    }
  },
  {
    category: "Data Visualization & BI",
    skills: ["Power BI", "Tableau", "Matplotlib", "Seaborn", "Recharts", "Interactive Data Dashboards"]
  },
  {
    category: "Web & API Engineering",
    skills: ["React 18", "TypeScript", "FastAPI", "Django", "Django REST Framework", "Flask", "PWA & Service Workers", "Web Speech API", "RESTful APIs", "Tailwind CSS", "Vite"]
  },
  {
    category: "Databases & Cloud Architecture",
    skills: ["PostgreSQL (Supabase)", "SQLAlchemy ORM", "MySQL", "SQLite", "MongoDB", "Serverless Pooling (NullPool)", "Relational Schema Design", "Role-Based Access (RBAC)", "Database Indexing"]
  },
  {
    category: "Professional Workplace Communication & Leadership",
    skills: ["Assertive Communication", "Conflict De-escalation", "Difficult Conversations & Stakeholder Alignment", "Team Leadership", "Cross-Functional Collaboration"],
    certificate: {
      name: "Handling Difficult Conversations",
      fileUrl: "./assets/certificates/FutureLearn_Handling_Difficult_Conversations_Tanishk_Sharma.pdf",
      issuer: "FutureLearn & PACKT / CPD Certified"
    }
  },
  {
    category: "Computer Science Foundations",
    skills: ["Data Structures & Algorithms (DSA)", "Object-Oriented Programming (OOP)", "Database Management Systems (DBMS)", "Monte Carlo Simulation", "Cryptography & Network Security", "Git & GitHub"]
  }
];

export const contactInfo: IContactInfo = {
  email: "tame3723@gmail.com",
  phone: "+91 8218554944",
  location: "Dehradun, Uttarakhand, India",
  github: "https://github.com/tame3723",
  linkedin: "https://www.linkedin.com/in/tanishk-sharma-235a89324/",
  instagram: "https://instagram.com/tame3723",
  resumeUrl: "./assets/resume.pdf",
  formspreeEndpoint: "https://formspree.io/f/xkgkgpeg"
};
