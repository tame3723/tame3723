import { IExperience } from './types';

export const experienceData: IExperience[] = [
  {
    id: "upcl-internship",
    organization: "Uttarakhand Power Corporation Limited (UPCL)",
    role: "Industrial Intern (IT & Enterprise Systems)",
    period: "June – July 2026",
    exactPeriod: "10 June 2026 – 28 July 2026 (49 Days)",
    type: "Industrial Internship",
    location: "O/o-SE (IT), Urja Bhawan, Dehradun",
    isConfidential: true,
    confidentialityNote: "Internal enterprise utility system developed during internship under government utility confidentiality guidelines.",
    logo: "./assets/images/UPCL_logo.png",
    certificateUrl: "./assets/certificates/UPCL_Internship_Certificate_Tanishk_Sharma.pdf",
    certificateTitle: "UPCL Vocational Training Certificate (O/o-SE IT)",
    skills: ["Django", "Django REST Framework", "SQLite", "Database Architecture", "RBAC Security", "Excel/PDF Export Modules", "Git/GitHub"],
    bullets: [
      "Co-developed the UPCL Unified Directory Management System (UUDMS), a centralized enterprise web application replacing decentralized department-wise Excel employee records (Django, SQLite, Bootstrap, DRF).",
      "Owned complete backend architecture: designed relational models, RESTful endpoints, custom database schemas, and automated Excel/PDF report generation modules.",
      "Engineered secure authentication and granular Role-Based Access Control (RBAC) to partition administrative privileges across state utility divisions.",
      "Managed Git feature branches, pull request reviews, and merge conflict resolution; conducted test cases and bug triage across deployment milestones."
    ],
    projectLink: "#/project/uudms"
  },
  {
    id: "srijan-internship",
    organization: "Bal Umang Drishya Sanstha (BUDS NGO) / UPES",
    role: "Group Lead · SRIJAN Social Internship",
    period: "June – July 2025",
    exactPeriod: "10 June 2025 – 31 July 2025",
    type: "Leadership & Social Impact",
    location: "Drop-in-Centre, Azaad Colony, Dehradun",
    certificateUrl: "./assets/certificates/BUDS_NGO_Internship_Certificate_Tanishk_Sharma.jpeg",
    certificateTitle: "BUDS NGO Marginalized Children Program Certificate",
    skills: ["Team Leadership", "Data Structuring", "Community Mobilization", "Field Logistics", "Beneficiary Profiling"],
    bullets: [
      "Directed team coordination, field operations, and community mobilization campaigns under the Marginalized Children and Young People (MCYP) program.",
      "Structured, cleaned, and validated a comprehensive field dataset of 349 children across informal settlements to coordinate educational and nutritional aid distribution.",
      "Organized remedial education, digital awareness workshops, and creative cultural engagement sessions for vulnerable and working youth.",
      "Coordinated cross-functional milestones, daily field reporting, and stakeholder communication between NGO project coordinators and student volunteers."
    ]
  }
];
