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

export const PipelineVisual: React.FC = () => {
  const [activeNode, setActiveNode] = useState<number>(3); // Default to ML Ensemble

  const nodes: PipelineNode[] = [
    {
      id: 'input',
      name: 'INPUT DATA',
      category: 'Telemetry Ingestion',
      icon: <Database size={14} />,
      detail: 'Demographic, study habit logs, attendance streams, and behavioral engagement telemetry.',
      metrics: '30+ Feature Columns',
    },
    {
      id: 'preprocess',
      name: 'PREPROCESSING',
      category: 'Pipeline Cleaning',
      icon: <Filter size={14} />,
      detail: 'Missing value imputation, categorical encoding, and outlier quantile filtering without data leakage.',
      metrics: 'Zero Data Leakage',
    },
    {
      id: 'features',
      name: 'FEATURE MATRIX',
      category: 'Vectorization',
      icon: <Sliders size={14} />,
      detail: 'Cognitive effort indexing, interaction terms, and normalized attendance weights in NumPy/Pandas.',
      metrics: 'Vectorized Operations',
    },
    {
      id: 'model',
      name: 'ML ENSEMBLE',
      category: 'Core Model',
      icon: <Cpu size={14} />,
      detail: 'Weighted voting ensemble combining XGBoost, CatBoost, and LightGBM gradient-boosted trees.',
      metrics: 'XGBoost + CatBoost + LightGBM',
    },
    {
      id: 'inference',
      name: 'PREDICTION',
      category: 'Inference Microservice',
      icon: <LineChart size={14} />,
      detail: 'Probabilistic grade distribution forecasting with sub-85ms response time on Flask API.',
      metrics: '< 85ms API Latency',
    },
    {
      id: 'outcome',
      name: 'ROADMAP',
      category: 'Advisory Engine',
      icon: <CheckCircle2 size={14} />,
      detail: 'Actionable intervention recommendations and personalized study roadmap for mentors and students.',
      metrics: 'Proactive Action Plan',
    },
  ];

  return (
    <div className="bg-surface border border-line rounded-lg p-5 font-mono text-xs select-none space-y-4">
      {/* Visual Header */}
      <div className="flex items-center justify-between pb-3 border-b border-line text-[11px] text-content-muted">
        <div className="flex items-center gap-2 text-content-primary font-bold uppercase tracking-wider">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan animate-pulse" />
          <span>EduPredict AI · Data Architecture Pipeline</span>
        </div>
        <span className="text-[10px] text-content-muted">Click or hover nodes to inspect</span>
      </div>

      {/* Nodes visual grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
        {nodes.map((node, idx) => {
          const isActive = activeNode === idx;
          return (
            <button
              key={node.id}
              onClick={() => setActiveNode(idx)}
              onMouseEnter={() => setActiveNode(idx)}
              className={`p-3 rounded border text-left transition-all relative cursor-pointer ${
                isActive
                  ? 'bg-surface-elevated border-cyan text-content-primary shadow-sm'
                  : 'bg-surface/60 border-line text-content-secondary hover:border-line-hover hover:text-content-primary'
              }`}
            >
              {isActive && (
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-cyan" />
              )}

              <div className="flex items-center justify-between mb-2">
                <span className={`p-1 rounded ${isActive ? 'text-cyan bg-cyan/10' : 'text-content-muted'}`}>
                  {node.icon}
                </span>
                <span className="text-[9px] text-content-muted font-mono">0{idx + 1}</span>
              </div>

              <div className="text-[11px] font-bold tracking-tight truncate">
                {node.name}
              </div>
              <div className="text-[9px] text-content-muted truncate mt-0.5">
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
          className="p-4 bg-surface-elevated/70 border border-line rounded flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
        >
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-bold text-cyan tracking-wider">
              {nodes[activeNode].name} — {nodes[activeNode].category}
            </span>
            <p className="text-content-secondary font-sans text-xs leading-relaxed">
              {nodes[activeNode].detail}
            </p>
          </div>

          <div className="text-right shrink-0 border-t sm:border-t-0 sm:border-l border-line pt-2 sm:pt-0 sm:pl-4">
            <span className="text-[9px] text-content-muted block uppercase">Telemetry</span>
            <span className="text-xs font-bold text-content-primary font-mono">{nodes[activeNode].metrics}</span>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
