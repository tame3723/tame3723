import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, Database, Binary, Code2, Server, Award, ExternalLink } from 'lucide-react';
import { ISkillGroup } from '../data/types';
import { CertificateModal } from './CertificateModal';

interface TechDomainsProps {
  skillGroups: ISkillGroup[];
}

interface DomainItem {
  id: string;
  title: string;
  icon: React.ReactNode;
  summary: string;
  technologies: string[];
  certificate?: {
    name: string;
    fileUrl: string;
    issuer: string;
  };
}

export const TechDomains: React.FC<TechDomainsProps> = ({ skillGroups }) => {
  const [selectedDomain, setSelectedDomain] = useState<string>('ml');
  const [activeCert, setActiveCert] = useState<{
    isOpen: boolean;
    title: string;
    issuer?: string;
    fileUrl: string;
  }>({
    isOpen: false,
    title: '',
    fileUrl: '',
  });

  // Match certifications from skillGroups
  const mlCert = skillGroups.find((g) => g.category.includes('Machine Learning'))?.certificate;
  const progCert = skillGroups.find((g) => g.category.includes('Programming'))?.certificate;
  const commCert = skillGroups.find((g) => g.category.includes('Communication'))?.certificate;

  const domains: DomainItem[] = [
    {
      id: 'ml',
      title: 'MACHINE LEARNING',
      icon: <Cpu size={15} />,
      summary: 'Supervised predictive ensembles, gradient-boosted decision trees, feature engineering, and rigorous cross-validated evaluation metrics.',
      technologies: ['scikit-learn', 'XGBoost', 'CatBoost', 'LightGBM', 'Feature Engineering', 'Model Evaluation', 'Hyperparameter Tuning'],
      certificate: mlCert,
    },
    {
      id: 'data',
      title: 'DATA SCIENCE & ANALYTICS',
      icon: <Database size={15} />,
      summary: 'Exploratory data analysis (EDA), statistical modeling, vectorized dataset wrangling, BI dashboards, and structured intelligence extraction.',
      technologies: ['Python', 'SQL', 'R', 'Pandas', 'NumPy', 'Power BI', 'Tableau', 'Statistics & Probability', 'Data Cleaning', 'EDA'],
      certificate: progCert,
    },
    {
      id: 'dsa',
      title: 'ALGORITHMS & DSA',
      icon: <Binary size={15} />,
      summary: 'Empirical runtime benchmarking, graph traversal heuristics, computational complexity profiling, and discrete mathematics.',
      technologies: ['Data Structures', 'Sorting & Searching', 'Graph Theory', 'Heuristic Optimization', 'Big-O Profiling'],
    },
    {
      id: 'software',
      title: 'SOFTWARE & APIS',
      icon: <Code2 size={15} />,
      summary: 'Full-stack application architecture, vernacular speech engines, PWA offline service workers, REST APIs, and multi-model LLM failover pipelines.',
      technologies: ['React 18', 'TypeScript', 'FastAPI', 'Django', 'Django REST Framework', 'PWA & Service Workers', 'Web Speech API', 'Multi-LLM Failover', 'Flask', 'Tailwind CSS', 'Vite'],
    },
    {
      id: 'enterprise',
      title: 'DATABASES & CLOUD INFRA',
      icon: <Server size={15} />,
      summary: 'Cloud relational database architecture (Supabase PostgreSQL), connection management, ORM abstractions, query indexing, and Role-Based Access Control (RBAC) data workflows.',
      technologies: ['PostgreSQL (Supabase)', 'SQLAlchemy ORM', 'SQLite', 'MySQL', 'MongoDB', 'Cloud Database Architecture', 'SQL Query Optimization', 'Relational Schemas', 'Role-Based Access (RBAC)'],
    },
    {
      id: 'communication',
      title: 'COMMUNICATION & LEADERSHIP',
      icon: <Award size={15} />,
      summary: 'CPD-certified professional competence in proactive problem solving, workplace adaptability, assertive communication, conflict de-escalation, and leading collaborative technical & field teams.',
      technologies: ['Problem Solving', 'Adaptability & Agility', 'Decisiveness', 'Team Leadership', 'Conflict De-escalation', 'Assertive Messaging', 'Cross-Functional Alignment'],
      certificate: commCert,
    },
  ];

  const active = domains.find((d) => d.id === selectedDomain) || domains[0];

  return (
    <>
      <div className="bg-surface/90 border border-line rounded-xl p-6 sm:p-8 space-y-6 font-mono text-xs">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-line text-[11px] text-content-muted">
          <span className="text-content-primary font-bold uppercase tracking-wider">
            TECHNICAL DOMAIN TAXONOMY
          </span>
          <span className="text-[10px] text-content-muted">Select domain to inspect</span>
        </div>

        {/* Domain Selection Tabs */}
        <div className="flex flex-wrap gap-2">
          {domains.map((domain) => {
            const isSelected = selectedDomain === domain.id;
            return (
              <button
                key={domain.id}
                onClick={() => setSelectedDomain(domain.id)}
                className={`px-3.5 py-2.5 rounded-lg border transition-all text-xs font-mono inline-flex items-center gap-2 cursor-pointer ${
                  isSelected
                    ? 'bg-surface-elevated border-cyan text-content-primary shadow-sm'
                    : 'bg-surface/60 border-line text-content-secondary hover:border-line-hover hover:text-content-primary'
                }`}
              >
                <span className={isSelected ? 'text-cyan' : 'text-content-muted'}>
                  {domain.icon}
                </span>
                <span>{domain.title}</span>
              </button>
            );
          })}
        </div>

        {/* Active Domain Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.15 }}
            className="p-5 sm:p-6 bg-surface-elevated/70 border border-line rounded-xl space-y-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="text-xs font-bold text-content-primary uppercase tracking-wider font-mono flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan shadow-[0_0_6px_rgba(6,182,212,0.8)]" />
                <span>{active.title}</span>
              </div>

              {/* Verified Certificate Pill if available */}
              {active.certificate && (
                <button
                  onClick={() =>
                    setActiveCert({
                      isOpen: true,
                      title: active.certificate!.name,
                      issuer: active.certificate!.issuer,
                      fileUrl: active.certificate!.fileUrl,
                    })
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1 bg-cyan/10 hover:bg-cyan/20 border border-cyan/40 hover:border-cyan text-cyan rounded-md text-[11px] font-mono font-semibold transition-all cursor-pointer self-start sm:self-auto"
                >
                  <Award size={12} />
                  <span>{active.certificate.name}</span>
                  <ExternalLink size={10} />
                </button>
              )}
            </div>

            <p className="text-content-secondary font-sans text-xs sm:text-sm leading-relaxed max-w-2xl">
              {active.summary}
            </p>

            <div className="flex flex-wrap gap-2 pt-3 border-t border-line">
              {active.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 bg-surface border border-line rounded text-content-primary text-xs font-mono"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Certificate Modal */}
      <CertificateModal
        isOpen={activeCert.isOpen}
        onClose={() => setActiveCert((prev) => ({ ...prev, isOpen: false }))}
        title={activeCert.title}
        issuer={activeCert.issuer}
        fileUrl={activeCert.fileUrl}
      />
    </>
  );
};
