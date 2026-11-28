import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, ExternalLink, Github, Lock, Cpu, Database, Wheat, BookOpen, CheckCircle2, Zap } from 'lucide-react';
import { projectsData } from '../data/projects';
import { VivekaDualSystemVisual } from '../components/VivekaDualSystemVisual';

const PROJECT_OVERVIEW_IMAGES: Record<string, string> = {
  'viveka': 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=2000&h=1125&q=85',
  'edupredict-ai': 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=2000&h=1125&q=85',
  'algorithm-performance-analyzer': 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=2000&h=1125&q=85',
  'graph-coloring-lab': 'https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=2000&h=1125&q=85',
  'uudms': 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=2000&h=1125&q=85',
  'techsphere-analytics': 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=2000&h=1125&q=85',
  'safe-drive-tech': 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=2000&h=1125&q=85',
  'groundwater-ml': 'https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=2000&h=1125&q=85',
  'kaggle-python': 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=2000&h=1125&q=85',
  'kaggle-ml': 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=2000&h=1125&q=85',
  'sih-tourism': 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=2000&h=1125&q=85',
};

export const ProjectDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const project = projectsData.find((p) => p.id === id) || projectsData[0];
  const [imageError, setImageError] = useState(false);

  const overviewImage = PROJECT_OVERVIEW_IMAGES[project.id] || (
    project.category.toLowerCase().includes('machine learning') || project.category.toLowerCase().includes('full-stack')
      ? 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=2000&h=1125&q=85'
      : project.category.toLowerCase().includes('algorithm')
      ? 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=2000&h=1125&q=85'
      : project.category.toLowerCase().includes('utility') || project.category.toLowerCase().includes('enterprise')
      ? 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=2000&h=1125&q=85'
      : project.category.toLowerCase().includes('graph')
      ? 'https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=2000&h=1125&q=85'
      : project.category.toLowerCase().includes('nlp') || project.category.toLowerCase().includes('analysis')
      ? 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=2000&h=1125&q=85'
      : 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=2000&h=1125&q=85'
  );

  return (
    <div className="bg-surface-deep text-content-primary min-h-screen pt-32 pb-24 font-sans relative z-10">
      <div className="max-w-4xl mx-auto px-6 space-y-12">
        {/* Back Link */}
        <a
          href="#/#work"
          className="inline-flex items-center gap-2 text-xs font-mono text-content-secondary hover:text-content-primary transition-colors"
        >
          <ArrowLeft size={14} />
          <span>BACK TO SELECTED WORK</span>
        </a>

        {/* Top Overview Image Block */}
        <div
          className="space-y-3 anim-fade"
          style={{
            animationDuration: '400ms',
            animationTimingFunction: 'cubic-bezier(0.25, 0.1, 0.25, 1)',
          }}
        >
          <div className="w-full aspect-[4/3] md:aspect-[16/9] max-h-[320px] md:max-h-[520px] rounded-[16px] overflow-hidden border border-white/10 shadow-2xl relative bg-neutral-950">
            {!imageError ? (
              <img
                src={overviewImage}
                alt={project.name}
                loading="eager"
                onError={() => setImageError(true)}
                className="w-full h-full object-cover object-center"
              />
            ) : (
              /* Monochrome Abstract Fallback: soft gradient, subtle grid overlay, and faint data science equation */
              <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-br from-neutral-900 via-black to-neutral-950 relative overflow-hidden select-none">
                <div
                  className="absolute inset-0 opacity-15"
                  style={{
                    backgroundImage: `linear-gradient(to right, rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                    backgroundSize: '32px 32px',
                  }}
                />
                <div className="relative z-10 text-center space-y-2">
                  <div className="font-mono text-xs text-white/50 tracking-widest uppercase">
                    {project.category} · SYSTEM TOPOLOGY
                  </div>
                  <div className="font-mono text-sm sm:text-base text-cyan/70 tracking-wider">
                    f(x) = argmin Σ L(y_i, ŷ_i) + λ·Ω(w)
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Small Caption Strip Below Image */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-content-muted px-1">
            <span className="text-content-secondary font-medium tracking-wide">{project.name}</span>
            <span className="text-content-faint max-w-lg truncate text-right">
              {project.shortDescription}
            </span>
          </div>
        </div>

        {/* Header Block */}
        <div className="space-y-4 pb-8 border-b border-line">
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-content-muted">
            <span className="uppercase text-cyan font-bold">{project.category}</span>
            <span>·</span>
            <span>2024 – 2026</span>
            {project.isConfidential && (
              <>
                <span>·</span>
                <span className="inline-flex items-center gap-1 text-cyan bg-cyan/10 border border-cyan/30 px-2 py-0.5 rounded">
                  <Lock size={11} />
                  <span>CONFIDENTIAL ENTERPRISE SYSTEM</span>
                </span>
              </>
            )}
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold text-content-primary tracking-tight">
            {project.name}
          </h1>

          <p className="text-lg text-content-secondary leading-relaxed font-sans">
            {project.shortDescription}
          </p>

          {/* Action Links */}
          <div className="flex flex-wrap items-center gap-4 pt-4 font-mono text-xs">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-content-primary hover:bg-white text-surface-deep font-bold rounded transition-colors"
              >
                <span>LAUNCH DEMO</span>
                <ExternalLink size={13} />
              </a>
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-surface-elevated hover:bg-line text-content-primary border border-line rounded transition-colors"
              >
                <Github size={13} />
                <span>SOURCE CODE</span>
              </a>
            )}

            {project.isConfidential && (
              <div className="p-3 bg-surface border border-line rounded text-content-secondary text-xs font-sans">
                {project.confidentialityNote}
              </div>
            )}
          </div>
        </div>

        {/* Structured Case Study Sections */}
        <div className="space-y-12">
          {/* 01 — Problem & Objective */}
          <section className="space-y-3">
            <div className="text-xs font-mono text-cyan uppercase tracking-widest font-semibold">
              01 — PROBLEM & OBJECTIVE
            </div>
            <h2 className="text-2xl font-bold text-content-primary">
              The Engineering Challenge
            </h2>
            <p className="text-content-secondary leading-relaxed text-sm sm:text-base">
              {project.problem}
            </p>
          </section>

          {/* 02 — Architecture & Technical Decisions */}
          <section className="space-y-4">
            <div className="text-xs font-mono text-cyan uppercase tracking-widest font-semibold">
              02 — ARCHITECTURE & DESIGN
            </div>
            <h2 className="text-2xl font-bold text-content-primary">
              Technical Implementation
            </h2>
            <p className="text-content-secondary leading-relaxed text-sm sm:text-base mb-4">
              {project.solution}
            </p>

            {/* If VIVEKA, show interactive dual system visualizer */}
            {project.id === 'viveka' && (
              <div className="my-6">
                <div className="text-xs font-mono text-content-muted mb-3 flex items-center justify-between">
                  <span className="uppercase text-cyan font-bold tracking-wider flex items-center gap-1.5">
                    <Zap size={13} />
                    INTERACTIVE DUAL SYSTEM SIMULATOR (TRY BOTH SUBSYSTEMS)
                  </span>
                  <span className="text-[11px] text-content-faint">Live React 18 Engine</span>
                </div>
                <VivekaDualSystemVisual />
              </div>
            )}

            {/* Subsystem Architecture Cards */}
            {project.id === 'viveka' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs pt-2">
                <div className="p-5 bg-surface border border-line rounded-lg space-y-3">
                  <div className="text-content-primary font-bold uppercase text-[11px] flex items-center gap-2">
                    <Wheat size={15} className="text-cyan" />
                    <span>Subsystem A: Kisan Mobile App (PWA)</span>
                  </div>
                  <p className="text-content-secondary font-sans text-xs leading-relaxed">
                    Designed for farmers in hillside fields with 1-tap mobile installation, service worker offline query caching, browser Web Speech API audio capture with Pahari LID classifier (Garhwali/Kumaoni/Hindi), G2P dialect normalization, DEM altitude geocoding, and live Open-Meteo 72h weather forecasts.
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1 text-[10px]">
                    <span className="px-2 py-0.5 bg-surface-elevated border border-line rounded text-cyan">PWA Service Worker</span>
                    <span className="px-2 py-0.5 bg-surface-elevated border border-line rounded text-cyan">dialect_adapter.py</span>
                    <span className="px-2 py-0.5 bg-surface-elevated border border-line rounded text-cyan">DEM Elevation</span>
                  </div>
                </div>

                <div className="p-5 bg-surface border border-line rounded-lg space-y-3">
                  <div className="text-content-primary font-bold uppercase text-[11px] flex items-center gap-2">
                    <BookOpen size={15} className="text-cyan" />
                    <span>Subsystem B: Shodh Monograph Portal</span>
                  </div>
                  <p className="text-content-secondary font-sans text-xs leading-relaxed">
                    Institutional research monograph with 4-quadrant epistemic evidence sorting (Supporting, Conflicting, Contextual, Unknowns), 5-stage decision simulator, Panchayat field governance review suite, Recharts analytics, and Cloud PostgreSQL on Supabase configured with connection management to prevent serverless connection exhaustion.
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1 text-[10px]">
                    <span className="px-2 py-0.5 bg-surface-elevated border border-line rounded text-cyan">4-Quadrant Sorting</span>
                    <span className="px-2 py-0.5 bg-surface-elevated border border-line rounded text-cyan">Cloud PostgreSQL</span>
                    <span className="px-2 py-0.5 bg-surface-elevated border border-line rounded text-cyan">Multi-LLM Failover</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
                <div className="p-5 bg-surface border border-line rounded space-y-2">
                  <div className="text-content-primary font-bold uppercase text-[11px] flex items-center gap-2">
                    <Cpu size={14} className="text-cyan" />
                    <span>Pipeline & Processing Engine</span>
                  </div>
                  <p className="text-content-secondary font-sans text-xs leading-relaxed">
                    Engineered with specialized algorithmic pipelines for high throughput, robust feature preprocessing, and cross-validated evaluation.
                  </p>
                </div>

                <div className="p-5 bg-surface border border-line rounded space-y-2">
                  <div className="text-content-primary font-bold uppercase text-[11px] flex items-center gap-2">
                    <Database size={14} className="text-cyan" />
                    <span>Data Ingestion & Integrity</span>
                  </div>
                  <p className="text-content-secondary font-sans text-xs leading-relaxed">
                    Strict schema enforcement, normalized database tables, and automated cleaning pipelines to maintain high fidelity across execution runs.
                  </p>
                </div>
              </div>
            )}
          </section>

          {/* 03 — Technical Stack */}
          <section className="space-y-3">
            <div className="text-xs font-mono text-cyan uppercase tracking-widest font-semibold">
              03 — TECHNICAL STACK
            </div>
            <div className="flex flex-wrap gap-2 font-mono text-xs">
              {project.tags.map((t) => (
                <span key={t} className="px-3 py-1 bg-surface border border-line rounded text-content-primary">
                  {t}
                </span>
              ))}
            </div>
          </section>

          {/* 04 — Key Results & Performance */}
          <section className="space-y-4">
            <div className="text-xs font-mono text-cyan uppercase tracking-widest font-semibold">
              04 — MEASURABLE RESULTS
            </div>
            <h2 className="text-2xl font-bold text-content-primary">
              Performance Telemetry & System Benchmarks
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 font-mono">
              {project.results.map((res) => (
                <div key={res.metricName} className="p-4 bg-surface border border-line rounded">
                  <div className="text-[10px] text-content-muted uppercase">{res.metricName}</div>
                  <div className="text-lg font-bold text-cyan mt-1">{res.metricValue}</div>
                </div>
              ))}
            </div>

            {/* If VIVEKA, render the empirical system latency benchmark table from the technical report */}
            {project.id === 'viveka' && (
              <div className="mt-6 p-5 bg-surface/70 border border-line rounded-lg space-y-4 font-mono text-xs">
                <div className="flex items-center justify-between pb-3 border-b border-line">
                  <span className="font-bold text-content-primary flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-emerald-400" />
                    <span>EMPIRICAL PIPELINE LATENCY PROFILE (117 AUTOMATED TESTS PASSING)</span>
                  </span>
                  <span className="text-[10px] text-content-muted">Windows 11 / Python 3.11 / Supabase</span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-line text-[10px] text-content-muted uppercase">
                        <th className="py-2 pr-4">Pipeline Stage</th>
                        <th className="py-2 px-4">Observed Latency / Metric</th>
                        <th className="py-2 pl-4">Testing Conditions & Details</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-line/60 text-content-secondary">
                      <tr>
                        <td className="py-2.5 pr-4 font-bold text-content-primary">Local SQL Evidence Search</td>
                        <td className="py-2.5 px-4 text-cyan font-bold">35 – 55 ms</td>
                        <td className="py-2.5 pl-4 font-sans text-xs">Executed against 58 knowledge records & 21 institutional sources</td>
                      </tr>
                      <tr>
                        <td className="py-2.5 pr-4 font-bold text-content-primary">Pahari LID Dialect Classifier</td>
                        <td className="py-2.5 px-4 text-cyan font-bold">8 – 14 ms</td>
                        <td className="py-2.5 pl-4 font-sans text-xs">TF-IDF n-grams + Logistic Regression on local CPU</td>
                      </tr>
                      <tr>
                        <td className="py-2.5 pr-4 font-bold text-content-primary">Groq LLaMA-3.3-70B Primary Inference</td>
                        <td className="py-2.5 px-4 text-cyan font-bold">820 – 1,450 ms</td>
                        <td className="py-2.5 pl-4 font-sans text-xs">Average across 20 test prompts with strict JSON schema parsing</td>
                      </tr>
                      <tr>
                        <td className="py-2.5 pr-4 font-bold text-content-primary">Gemini Flash Lite Failover</td>
                        <td className="py-2.5 px-4 text-cyan font-bold">1,850 – 2,400 ms</td>
                        <td className="py-2.5 pl-4 font-sans text-xs">Automated secondary route when Groq hits timeout or 429 quota</td>
                      </tr>
                      <tr>
                        <td className="py-2.5 pr-4 font-bold text-content-primary">PWA Service Worker Retrieval</td>
                        <td className="py-2.5 px-4 text-emerald-400 font-bold">12 – 25 ms</td>
                        <td className="py-2.5 pl-4 font-sans text-xs">Serving cached query responses in zero-connectivity airplane mode</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="pt-3 border-t border-line text-[11px] text-content-muted flex items-center justify-between font-sans">
                  <span>Presented and demonstrated at the <strong>UPES AI4SDG Conference</strong> before university leadership and faculty.</span>
                  <span className="font-mono text-cyan text-[10px]">VERIFIED BENCHMARK</span>
                </div>
              </div>
            )}
          </section>

          {/* 05 — Challenges & Resolutions */}
          {project.challenges && project.challenges.length > 0 && (
            <section className="space-y-4">
              <div className="text-xs font-mono text-cyan uppercase tracking-widest font-semibold">
                05 — CHALLENGES & RESOLUTIONS
              </div>
              <div className="space-y-3">
                {project.challenges.map((c, i) => (
                  <div key={i} className="p-4 bg-surface border border-line rounded flex items-start gap-3 text-xs text-content-secondary font-sans leading-relaxed">
                    <span className="text-cyan font-mono mt-0.5">0{i + 1}</span>
                    <span>{c}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* 06 — Future Iterations */}
          <section className="space-y-3 pt-6 border-t border-line font-mono text-xs">
            <div className="text-content-muted uppercase tracking-widest text-[11px]">
              06 — FUTURE ITERATIONS
            </div>
            <p className="text-content-secondary font-sans text-sm leading-relaxed">
              {project.futureImprovements || "Future work includes containerized microservice deployment via Docker, automated CI/CD evaluation benchmarks on GitHub Actions, and integration of real-time streaming pipelines."}
            </p>
          </section>
        </div>

        {/* Navigation Footer */}
        <div className="pt-8 border-t border-line flex items-center justify-between font-mono text-xs">
          <a
            href="#/#work"
            className="inline-flex items-center gap-1.5 text-content-secondary hover:text-content-primary transition-colors"
          >
            <ArrowLeft size={13} />
            <span>ALL WORK</span>
          </a>

          <a
            href="#/#contact"
            className="inline-flex items-center gap-1 text-cyan hover:underline transition-colors"
          >
            <span>DISCUSS PROJECT</span>
            <ArrowUpRight size={13} />
          </a>
        </div>
      </div>
    </div>
  );
};
