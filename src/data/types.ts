export interface IProject {
  id: string;
  name: string;
  category: string;
  shortDescription: string;
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
  archived?: boolean;
  isConfidential?: boolean;
  confidentialityNote?: string;
  problem: string;
  motivation: string;
  solution: string;
  challenges: string[];
  results: {
    metricName: string;
    metricValue: string;
  }[];
  lessonsLearned: string;
  futureImprovements: string;
}

export interface IExperience {
  id: string;
  organization: string;
  role: string;
  period: string;
  exactPeriod?: string;
  type: string;
  location?: string;
  bullets: string[];
  skills: string[];
  projectLink?: string;
  isConfidential?: boolean;
  confidentialityNote?: string;
  logo?: string;
  certificateUrl?: string;
  certificateTitle?: string;
}

export interface ISkillGroup {
  category: string;
  skills: string[];
  certificate?: {
    name: string;
    fileUrl: string;
    issuer: string;
  };
}

export interface IEducationItem {
  institution: string;
  degree: string;
  specialization?: string;
  minor?: string;
  period: string;
  score: string;
  scoreLabel: string;
  highlights?: string[];
}

export interface IAchievement {
  id: string;
  title: string;
  issuer: string;
  description: string;
  category: 'academic' | 'leadership' | 'certification';
  certificateFile?: string;
  date?: string;
}

export interface IContactInfo {
  email: string;
  phone: string;
  location: string;
  github: string;
  linkedin: string;
  instagram: string;
  resumeUrl: string;
  formspreeEndpoint: string;
}
