import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Database, Binary, Cpu, Code2, Server } from 'lucide-react';

interface ConstellationDomain {
  id: string;
  name: string;
  icon: React.ReactNode;
  summary: string;
  skills: string[];
}

export const TechnicalConstellation: React.FC = () => {
  const [selectedDomain, setSelectedDomain] = useState<string>('ml');

  const domains: ConstellationDomain[] = [
    {
      id: 'ml',
      name: 'MACHINE LEARNING',
      icon: <Cpu size={16} />,
      summary: 'Supervised predictive ensembles, gradient boosting, and evaluation metrics.',
      skills: ['scikit-learn', 'XGBoost', 'CatBoost', 'LightGBM', 'Feature Engineering', 'Model Evaluation', 'Hyperparameter Tuning'],
    },
    {
      id: 'data',
      name: 'DATA SCIENCE & ANALYTICS',
      icon: <Database size={16} />,
      summary: 'Exploratory data analysis, statistical modeling, and vectorized manipulation.',
      skills: ['Python', 'SQL', 'Pandas', 'NumPy', 'Statistics & Probability', 'Exploratory Analysis (EDA)', 'Data Cleaning'],
    },
    {
      id: 'dsa',
      name: 'ALGORITHMS & DSA',
      icon: <Binary size={16} />,
      summary: 'Computational complexity benchmarking, graph heuristics, and discrete mathematics.',
      skills: ['Data Structures', 'Sorting & Searching Algorithms', 'Graph Theory', 'Heuristic Optimization', 'Big-O Profiling'],
    },
    {
      id: 'software',
      name: 'SOFTWARE ENGINEERING',
      icon: <Code2 size={16} />,
      summary: 'Full-stack application logic, component state, API schemas, and version control.',
      skills: ['React', 'TypeScript', 'Flask', 'REST APIs', 'Git / GitHub', 'Tailwind CSS', 'HTML / CSS'],
    },
    {
      id: 'enterprise',
      name: 'DATABASES & ENTERPRISE',
      icon: <Server size={16} />,
      summary: 'Database normalization, role-based security access, and state utility workflows.',
      skills: ['SQL Query Design', 'Database Schemas', 'RBAC Security', 'Smart Metering Systems', 'IT Infrastructure'],
    },
  ];

  const active = domains.find((d) => d.id === selectedDomain) || domains[0];

  return (
    <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-6 font-mono text-xs space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-zinc-800 text-[11px] text-zinc-400">
        <span className="text-zinc-200 font-bold uppercase tracking-wider">
          Interactive Technical Domain Constellation
        </span>
        <span className="text-zinc-500 font-mono text-[10px]">Select domain to inspect</span>
      </div>

      {/* Domain Selector Pills */}
      <div className="flex flex-wrap gap-2">
        {domains.map((domain) => {
          const isSelected = selectedDomain === domain.id;
          return (
            <button
              key={domain.id}
              onClick={() => setSelectedDomain(domain.id)}
              className={`px-3.5 py-2 rounded border transition-all text-xs font-mono inline-flex items-center gap-2 cursor-pointer ${
                isSelected
                  ? 'bg-zinc-900 border-emerald-400 text-zinc-100'
                  : 'bg-zinc-950/80 border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
              }`}
            >
              <span className={isSelected ? 'text-emerald-400' : 'text-zinc-500'}>
                {domain.icon}
              </span>
              <span>{domain.name}</span>
            </button>
          );
        })}
      </div>

      {/* Selected Domain View */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.15 }}
          className="p-5 bg-zinc-900/50 border border-zinc-800/80 rounded space-y-4"
        >
          <div className="space-y-1">
            <div className="text-xs font-bold text-zinc-200 uppercase tracking-wider font-mono flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span>{active.name}</span>
            </div>
            <p className="text-zinc-400 font-sans text-xs leading-relaxed">
              {active.summary}
            </p>
          </div>

          <div className="flex flex-wrap gap-2 pt-2 border-t border-zinc-800">
            {active.skills.map((skill) => (
              <span
                key={skill}
                className="px-2.5 py-1 bg-zinc-950 border border-zinc-800 rounded text-zinc-300 text-xs font-mono"
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
