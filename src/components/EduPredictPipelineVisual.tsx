import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Database, Filter, Sliders, Cpu, LineChart, CheckCircle2 } from 'lucide-react';

interface PipelineNode {
  id: string;
  name: string;
  category: string;
  icon: React.ReactNode;
  detail: string;
  metrics: string;
}

export const EduPredictPipelineVisual: React.FC = () => {
  const [activeNode, setActiveNode] = useState<number>(3); // Default to Model Ensemble

  const nodes: PipelineNode[] = [
    {
      id: 'input',
      name: 'INPUT DATA',
      category: 'Telemetry',
      icon: <Database size={15} />,
      detail: 'Demographic, study time tracking, and behavioral engagement log ingestion.',
      metrics: '30+ feature columns',
    },
    {
      id: 'preprocess',
      name: 'PREPROCESSING',
      category: 'Cleaning',
      icon: <Filter size={15} />,
      detail: 'Missing value imputation, categorical encoding, and outlier quantile filtering.',
      metrics: 'Zero data leakage',
    },
    {
      id: 'features',
      name: 'FEATURE MATRIX',
      category: 'Engineering',
      icon: <Sliders size={15} />,
      detail: 'Cognitive effort indexing, interaction terms, and normalized attendance weights.',
      metrics: 'Vectorized in NumPy',
    },
    {
      id: 'model',
      name: 'ML ENSEMBLE',
      category: 'Core Model',
      icon: <Cpu size={15} />,
      detail: 'Weighted voting ensemble combining XGBoost, CatBoost, and LightGBM models.',
      metrics: '94.2% test accuracy',
    },
    {
      id: 'inference',
      name: 'PREDICTION',
      category: 'Inference',
      icon: <LineChart size={15} />,
      detail: 'Probabilistic grade distribution and early academic trajectory classification.',
      metrics: '< 85ms API latency',
    },
    {
      id: 'outcome',
      name: 'ROADMAP',
      category: 'Advisory',
      icon: <CheckCircle2 size={15} />,
      detail: 'Personalized study hour recommendations and intervention alerts for educators.',
      metrics: 'Actionable guidance',
    },
  ];

  return (
    <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-5 font-mono text-xs select-none">
      {/* Header telemetry */}
      <div className="flex items-center justify-between pb-3 border-b border-zinc-800 text-[11px] text-zinc-400">
        <div className="flex items-center gap-2 text-zinc-300 font-bold uppercase tracking-wider">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>EduPredict Architecture Pipeline</span>
        </div>
        <span className="text-zinc-500 font-mono text-[10px]">
          Hover nodes to inspect
        </span>
      </div>

      {/* Nodes visual chain */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2 my-5">
        {nodes.map((node, idx) => {
          const isActive = activeNode === idx;
          return (
            <button
              key={node.id}
              onClick={() => setActiveNode(idx)}
              onMouseEnter={() => setActiveNode(idx)}
              className={`p-3 rounded border text-left transition-all duration-150 relative cursor-pointer ${
                isActive
                  ? 'bg-zinc-900 border-emerald-400 text-zinc-100 shadow-sm'
                  : 'bg-zinc-950/80 border-zinc-800/80 text-zinc-400 hover:border-zinc-700 hover:text-zinc-300'
              }`}
            >
              {/* Active cyan/emerald indicator line */}
              {isActive && (
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-emerald-400" />
              )}

              <div className="flex items-center justify-between mb-2">
                <span className={`p-1 rounded ${isActive ? 'text-emerald-400 bg-emerald-950/50' : 'text-zinc-500'}`}>
                  {node.icon}
                </span>
                <span className="text-[9px] text-zinc-500 font-mono">0{idx + 1}</span>
              </div>

              <div className="text-[11px] font-bold tracking-tight truncate">
                {node.name}
              </div>
              <div className="text-[9px] text-zinc-500 truncate mt-0.5">
                {node.category}
              </div>
            </button>
          );
        })}
      </div>

      {/* Node Detail Callout */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeNode}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.15 }}
          className="p-3.5 bg-zinc-900/60 border border-zinc-800 rounded flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
        >
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-bold text-emerald-400 tracking-wider">
              {nodes[activeNode].name} — {nodes[activeNode].category}
            </span>
            <p className="text-zinc-300 font-sans text-xs leading-relaxed">
              {nodes[activeNode].detail}
            </p>
          </div>

          <div className="text-right shrink-0 border-t sm:border-t-0 sm:border-l border-zinc-800 pt-2 sm:pt-0 sm:pl-4">
            <span className="text-[9px] text-zinc-500 block uppercase">Telemetry</span>
            <span className="text-xs font-bold text-zinc-200 font-mono">{nodes[activeNode].metrics}</span>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
