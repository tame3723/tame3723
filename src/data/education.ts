import { IEducationItem } from './types';

export const educationList: IEducationItem[] = [
  {
    institution: "University of Petroleum and Energy Studies (UPES), Dehradun",
    degree: "Bachelor of Technology (B.Tech) in Computer Science & Engineering",
    specialization: "Data Science & Machine Learning",
    minor: "Aerospace Engineering",
    period: "2024 – 2028 (Expected)",
    score: "8.72 / 10.0",
    scoreLabel: "Current CGPA (5th Sem)",
    highlights: [
      "Specializing in Large-scale Data Analytics, Machine Learning Ensembles, and NLP",
      "Minor Focus: Aerospace Engineering & Computational Modeling",
      "Core Coursework: Data Visualization, Monte Carlo Simulation, Research Methodology, DBMS, Object-Oriented Analysis & Design, Cryptography & Network Security, Formal Languages & Automata Theory",
      "SEC Top 5 Rank Academic Standing & SEG UPES Student Chapter Core Committee (2024–2025)"
    ]
  },
  {
    institution: "Doon International School Riverside Campus, Dehradun",
    degree: "Senior Secondary School Certificate (Class XII — CBSE)",
    specialization: "Science (Physics, Chemistry, Mathematics, Computer Science)",
    period: "Completed March 2024",
    score: "87%",
    scoreLabel: "2nd Position in School (Science)",
    highlights: [
      "Rigorous foundations in Mathematics, Analytical Reasoning, and Computer Science"
    ]
  }
];

export const educationSummary = {
  institution: "UPES Dehradun",
  degree: "B.Tech CSE (Data Science)",
  minor: "Aerospace Eng.",
  cgpa: "8.72/10",
  graduationYear: "2028",
  currentStage: "5th Semester"
};
