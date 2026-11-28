import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, RotateCcw, Zap, Activity, Cpu, Network, ShieldCheck, Database, Server, KeyRound } from 'lucide-react';

/* 1. EduPredict Interactive Predictor Widget */
export const EduPredictWidget: React.FC = () => {
  const [studyHours, setStudyHours] = useState(7);
  const [attendance, setAttendance] = useState(90);
  const [modelConfidence, setModelConfidence] = useState(94);
  const [prediction, setPrediction] = useState('Grade A+ (Distinction)');

  useEffect(() => {
    const score = studyHours * 5.5 + attendance * 0.55;
    if (score >= 82) {
      setPrediction('Grade A+ (Distinction)');
      setModelConfidence(95);
    } else if (score >= 68) {
      setPrediction('Grade A (First Class)');
      setModelConfidence(90);
    } else if (score >= 50) {
      setPrediction('Grade B (Standard)');
      setModelConfidence(84);
    } else {
      setPrediction('Academic Support Required');
      setModelConfidence(88);
    }
  }, [studyHours, attendance]);

  return (
    <div className="bg-slate-950 text-slate-100 p-5 rounded-2xl font-sans text-xs border border-slate-800/80 shadow-2xl flex flex-col justify-between h-full relative overflow-hidden">
      {/* Subtle top glow */}
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-indigo-600/20 rounded-full blur-2xl pointer-events-none" />

      {/* Header telemetry */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-800/80 relative z-10">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center border border-indigo-500/30">
            <Cpu size={14} />
          </div>
          <span className="font-bold text-slate-200 tracking-wider text-[11px] uppercase font-mono">Ensemble Predictor</span>
        </div>
        <span className="bg-indigo-950/80 text-indigo-300 border border-indigo-700/60 px-2.5 py-0.5 rounded-full font-mono text-[10px] font-semibold">
          XGBoost + CatBoost
        </span>
      </div>

      {/* Live Sliders */}
      <div className="space-y-3.5 my-3 relative z-10">
        <div>
          <div className="flex justify-between text-slate-300 mb-1.5 font-medium">
            <span className="text-slate-400">Weekly Study Effort:</span>
            <span className="font-mono text-indigo-400 font-bold">{studyHours} hrs/week</span>
          </div>
          <input
            type="range"
            min="1"
            max="12"
            value={studyHours}
            onChange={(e) => setStudyHours(Number(e.target.value))}
            className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
          />
        </div>

        <div>
          <div className="flex justify-between text-slate-300 mb-1.5 font-medium">
            <span className="text-slate-400">Classroom Attendance:</span>
            <span className="font-mono text-emerald-400 font-bold">{attendance}%</span>
          </div>
          <input
            type="range"
            min="40"
            max="100"
            value={attendance}
            onChange={(e) => setAttendance(Number(e.target.value))}
            className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
          />
        </div>
      </div>

      {/* Prediction Output Card */}
      <div className="bg-gradient-to-r from-slate-900 to-indigo-950/40 p-3.5 rounded-xl border border-indigo-900/50 relative z-10 flex items-center justify-between">
        <div>
          <div className="text-[10px] text-indigo-300/80 font-mono uppercase tracking-wider font-semibold">Forecast Outcome</div>
          <div className="text-sm font-extrabold text-white mt-0.5 tracking-tight">{prediction}</div>
        </div>
        <div className="text-right">
          <div className="text-[10px] text-slate-400 font-mono">Confidence</div>
          <div className="text-xs font-bold text-emerald-400 font-mono">{modelConfidence}%</div>
        </div>
      </div>
    </div>
  );
};

/* 2. Algorithm Performance Live Complexity Profiler */
export const AlgorithmProfilerWidget: React.FC = () => {
  const [arraySize, setArraySize] = useState(1200);
  const [running, setRunning] = useState(false);
  const [progress, setProgress] = useState(0);

  const getMetrics = (size: number) => ({
    mergeSort: Math.round(size * Math.log2(size) * 0.038),
    quickSort: Math.round(size * Math.log2(size) * 0.031),
    bubbleSort: Math.round(Math.pow(size / 100, 2) * 24),
  });

  const metrics = getMetrics(arraySize);

  const runBenchmark = () => {
    setRunning(true);
    setProgress(0);
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          setRunning(false);
          return 100;
        }
        return p + 25;
      });
    }, 75);
  };

  return (
    <div className="bg-slate-950 text-slate-100 p-5 rounded-2xl font-sans text-xs border border-slate-800/80 shadow-2xl flex flex-col justify-between h-full relative overflow-hidden">
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-emerald-600/20 rounded-full blur-2xl pointer-events-none" />

      <div className="flex items-center justify-between pb-3 border-b border-slate-800/80 relative z-10">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-500/30">
            <Activity size={14} />
          </div>
          <span className="font-bold text-slate-200 tracking-wider text-[11px] uppercase font-mono">Runtime Engine</span>
        </div>
        <button
          onClick={runBenchmark}
          disabled={running}
          className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 text-white px-3 py-1 rounded-full font-semibold transition-all text-[11px] shadow-sm cursor-pointer"
        >
          {running ? <RotateCcw className="animate-spin" size={11} /> : <Play size={11} />}
          <span>{running ? 'Benchmarking...' : 'Test Speed'}</span>
        </button>
      </div>

      <div className="my-2.5 relative z-10">
        <div className="flex justify-between text-slate-300 mb-1.5 font-medium">
          <span className="text-slate-400">Input Data Volume:</span>
          <span className="font-mono text-emerald-400 font-bold">{arraySize.toLocaleString()} elements</span>
        </div>
        <input
          type="range"
          min="200"
          max="5000"
          step="100"
          value={arraySize}
          onChange={(e) => setArraySize(Number(e.target.value))}
          className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
        />
        {running && (
          <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden mt-2">
            <div className="bg-emerald-500 h-full transition-all duration-75" style={{ width: `${progress}%` }} />
          </div>
        )}
      </div>

      <div className="space-y-1.5 font-mono text-[11px] relative z-10">
        <div className="flex items-center justify-between bg-slate-900/80 px-3 py-1.5 rounded-lg border border-slate-800">
          <span className="text-emerald-300 font-sans text-xs">Merge Sort (O(n log n)):</span>
          <span className="text-emerald-400 font-bold">{metrics.mergeSort} μs</span>
        </div>
        <div className="flex items-center justify-between bg-slate-900/80 px-3 py-1.5 rounded-lg border border-slate-800">
          <span className="text-cyan-300 font-sans text-xs">Quick Sort (Average):</span>
          <span className="text-cyan-400 font-bold">{metrics.quickSort} μs</span>
        </div>
        <div className="flex items-center justify-between bg-slate-900/80 px-3 py-1.5 rounded-lg border border-slate-800">
          <span className="text-rose-300 font-sans text-xs">Bubble Sort (O(n²)):</span>
          <span className="text-rose-400 font-bold">{metrics.bubbleSort} μs</span>
        </div>
      </div>
    </div>
  );
};

/* 3. Interactive Graph Coloring Topology Simulator */
export const GraphColoringWidget: React.FC = () => {
  const colors = ['#8B5CF6', '#10B981', '#F59E0B', '#EF4444', '#06B6D4'];
  const [nodeColors, setNodeColors] = useState([0, 1, 2, 0, 1, 2]);

  const cycleNodeColor = (index: number) => {
    setNodeColors((prev) => {
      const next = [...prev];
      next[index] = (next[index] + 1) % colors.length;
      return next;
    });
  };

  const applyWelshPowell = () => {
    setNodeColors([0, 1, 0, 2, 1, 0]);
  };

  return (
    <div className="bg-slate-950 text-slate-100 p-5 rounded-2xl font-sans text-xs border border-slate-800/80 shadow-2xl flex flex-col justify-between h-full relative overflow-hidden">
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-purple-600/20 rounded-full blur-2xl pointer-events-none" />

      <div className="flex items-center justify-between pb-2 border-b border-slate-800/80 relative z-10">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-purple-500/20 text-purple-400 flex items-center justify-center border border-purple-500/30">
            <Network size={14} />
          </div>
          <span className="font-bold text-slate-200 tracking-wider text-[11px] uppercase font-mono">Chromatic Sandbox</span>
        </div>
        <button
          onClick={applyWelshPowell}
          className="bg-purple-600 hover:bg-purple-500 text-white px-2.5 py-1 rounded-full font-semibold transition-colors text-[10px] cursor-pointer shadow-sm"
        >
          Auto Welsh-Powell
        </button>
      </div>

      <div className="relative h-28 w-full my-2 bg-slate-900/60 rounded-xl border border-slate-800/80 overflow-hidden flex items-center justify-center relative z-10">
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          <line x1="25%" y1="30%" x2="50%" y2="20%" stroke="#475569" strokeWidth="1.5" />
          <line x1="50%" y1="20%" x2="75%" y2="35%" stroke="#475569" strokeWidth="1.5" />
          <line x1="25%" y1="30%" x2="35%" y2="75%" stroke="#475569" strokeWidth="1.5" />
          <line x1="50%" y1="20%" x2="65%" y2="75%" stroke="#475569" strokeWidth="1.5" />
          <line x1="75%" y1="35%" x2="85%" y2="70%" stroke="#475569" strokeWidth="1.5" />
          <line x1="35%" y1="75%" x2="65%" y2="75%" stroke="#475569" strokeWidth="1.5" />
        </svg>

        {[
          { x: '25%', y: '30%', label: 'v1' },
          { x: '50%', y: '20%', label: 'v2' },
          { x: '75%', y: '35%', label: 'v3' },
          { x: '35%', y: '75%', label: 'v4' },
          { x: '65%', y: '75%', label: 'v5' },
          { x: '85%', y: '70%', label: 'v6' },
        ].map((node, i) => (
          <button
            key={i}
            onClick={() => cycleNodeColor(i)}
            style={{
              left: node.x,
              top: node.y,
              backgroundColor: colors[nodeColors[i]],
              transform: 'translate(-50%, -50%)',
            }}
            className="absolute w-7 h-7 rounded-full text-white font-mono font-bold text-[10px] shadow-lg border-2 border-slate-900 transition-all hover:scale-125 flex items-center justify-center cursor-pointer"
            title="Click node to cycle color"
          >
            {node.label}
          </button>
        ))}
      </div>

      <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono relative z-10">
        <span>Click nodes to cycle color</span>
        <span className="text-purple-300 font-bold bg-purple-950/80 px-2 py-0.5 rounded border border-purple-800/60">
          χ(G) = 3 colors
        </span>
      </div>
    </div>
  );
};

/* 4. TechSphere NLP Domain Visualizer */
export const TechSphereNLPWidget: React.FC = () => {
  const domains = [
    { name: 'Software Engineering', count: '14,210 roles', pct: 90, color: 'bg-cyan-500' },
    { name: 'Data Science & AI/ML', count: '11,450 roles', pct: 78, color: 'bg-blue-500' },
    { name: 'Cloud & Infrastructure', count: '8,920 roles', pct: 65, color: 'bg-indigo-500' },
    { name: 'Cybersecurity & Systems', count: '3,710 roles', pct: 40, color: 'bg-teal-500' },
  ];

  return (
    <div className="bg-slate-950 text-slate-100 p-5 rounded-2xl font-sans text-xs border border-slate-800/80 shadow-2xl flex flex-col justify-between h-full relative overflow-hidden">
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-cyan-600/20 rounded-full blur-2xl pointer-events-none" />

      <div className="flex items-center justify-between pb-3 border-b border-slate-800/80 relative z-10">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-cyan-500/20 text-cyan-400 flex items-center justify-center border border-cyan-500/30">
            <Zap size={14} />
          </div>
          <span className="font-bold text-slate-200 tracking-wider text-[11px] uppercase font-mono">NLP Ingestion Stream</span>
        </div>
        <span className="font-mono text-cyan-300 text-[10px] bg-cyan-950/80 px-2.5 py-0.5 rounded-full border border-cyan-800/60 font-semibold">
          1.34M+ Records
        </span>
      </div>

      <div className="space-y-2.5 my-3 relative z-10">
        {domains.map((dom) => (
          <div key={dom.name}>
            <div className="flex justify-between text-[11px] mb-1">
              <span className="text-slate-300 font-medium">{dom.name}</span>
              <span className="font-mono text-slate-400">{dom.count}</span>
            </div>
            <div className="w-full bg-slate-800/80 h-2 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${dom.pct}%` }}
                transition={{ duration: 0.8, delay: 0.15 }}
                className={`h-full ${dom.color}`}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="bg-slate-900/80 p-2.5 rounded-xl border border-slate-800 flex justify-between items-center text-[10px] font-mono relative z-10">
        <span className="text-slate-400">Total Analyzed:</span>
        <span className="text-cyan-400 font-bold">1,338,988 job descriptions</span>
      </div>
    </div>
  );
};

/* 5. UUDMS Enterprise Architecture Widget */
export const UUDMSArchitectureWidget: React.FC = () => {
  return (
    <div className="bg-slate-950 text-slate-100 p-5 rounded-2xl font-sans text-xs border border-slate-800/80 shadow-2xl flex flex-col justify-between h-full relative overflow-hidden">
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-amber-600/20 rounded-full blur-2xl pointer-events-none" />

      <div className="flex items-center justify-between pb-3 border-b border-slate-800/80 relative z-10">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-500/30">
            <Database size={14} />
          </div>
          <span className="font-bold text-slate-200 tracking-wider text-[11px] uppercase font-mono">Enterprise Utility Schema</span>
        </div>
        <span className="bg-amber-950/80 text-amber-300 border border-amber-700/60 px-2.5 py-0.5 rounded-full font-mono text-[10px] font-semibold">
          UPCL Internship
        </span>
      </div>

      <div className="my-3 space-y-2 relative z-10">
        <div className="flex items-center justify-between bg-slate-900/80 p-2.5 rounded-xl border border-slate-800">
          <div className="flex items-center gap-2">
            <ShieldCheck size={16} className="text-emerald-400" />
            <span className="text-slate-200 font-medium text-xs">Role-Based Access Control (RBAC)</span>
          </div>
          <span className="text-emerald-400 font-mono text-[10px] font-bold">Encrypted</span>
        </div>
        <div className="flex items-center justify-between bg-slate-900/80 p-2.5 rounded-xl border border-slate-800">
          <div className="flex items-center gap-2">
            <Server size={16} className="text-cyan-400" />
            <span className="text-slate-200 font-medium text-xs">RTDAS Automated Meter Telemetry</span>
          </div>
          <span className="text-cyan-400 font-mono text-[10px] font-bold">Indexed</span>
        </div>
      </div>

      <div className="p-2.5 bg-amber-950/50 border border-amber-800/60 rounded-xl flex items-center gap-2 text-amber-200 text-[11px] relative z-10">
        <KeyRound size={14} className="shrink-0 text-amber-400" />
        <span>Confidential State Utility Data Protocol</span>
      </div>
    </div>
  );
};
