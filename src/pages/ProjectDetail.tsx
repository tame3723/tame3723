import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, ExternalLink, Github, Lock, Cpu, Database, Wheat, BookOpen, CheckCircle2, Zap } from 'lucide-react';
import { projectsData } from '../data/projects';
import { VivekaDualSystemVisual } from '../components/VivekaDualSystemVisual';

const PROJECT_OVERVIEW_IMAGES: Record<string, string> = {
  viveka: './assets/images/tanishk_conference_presentation.webp',
  'graph-coloring-lab': 'https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=1600&h=900&q=85',
  uudms: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1600&h=900&q=85',
  'techsphere-analytics': 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=1600&h=900&q=85',
  nexuschat: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1600&h=900&q=85',
};

export const ProjectDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const project = projectsData.find((p) => p.id === id) || projectsData[0];
  const [imageError, setImageError] = useState(false);

  const overviewImage = PROJECT_OVERVIEW_IMAGES[project.id];

  return (
    <div className="dark-grid-band text-lighttext min-h-screen py-12 sm:py-16 font-sans">
      <div className="max-w-4xl mx-auto px-6 space-y-12">
        <a
          href="#/#projects"
          className="inline-flex items-center gap-2 text-xs font-mono text-saffron hover:underline"
        >
          <ArrowLeft size={14} />
          <span>Back to projects</span>
        </a>

        {overviewImage && (
          <div className="space-y-2.5 anim-fade">
            <div className="w-full aspect-[16/9] max-h-[460px] rounded-[5px] overflow-hidden border border-lighttext/15 bg-obsidian-raised shadow-2xl">
              {!imageError ? (
                <img
                  src={overviewImage}
                  alt={project.name}
                  loading="eager"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-obsidian-raised">
                  <div className="font-mono text-xs text-lighttext-muted uppercase tracking-widest">
                    {project.category}
                  </div>
                </div>
              )}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-lighttext-muted px-1">
              <span className="text-lighttext font-medium">{project.name}</span>
              <span className="max-w-lg truncate">{project.shortDescription}</span>
            </div>
          </div>
        )}

        {/* Header */}
        <div className="space-y-4 pb-8 border-b border-lighttext/15">
          <div className="flex flex-wrap items-center gap-2.5 text-xs">
            <span className="font-mono uppercase text-saffron font-semibold">{project.category}</span>
            <span className="text-lighttext-faint">·</span>
            <span className="font-mono text-lighttext-muted">2024 – 2026</span>
            {project.isConfidential && (
              <span className="inline-flex items-center gap-1.5 text-lighttext-muted bg-white/[0.05] border border-lighttext/15 px-2.5 py-0.5 rounded-[2px] text-xs font-mono">
                <Lock size={11} className="text-saffron" />
                <span>Confidential Enterprise System</span>
              </span>
            )}
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-bold text-lighttext tracking-[-0.045em]">
            {project.name}
          </h1>

          <p className="text-base sm:text-lg text-lighttext-muted leading-relaxed">
            {project.shortDescription}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-saffron hover:bg-transparent hover:text-saffron border border-saffron text-obsidian font-semibold text-xs rounded-[3px] transition-all"
              >
                <span>Launch Live Demo</span>
                <ExternalLink size={13} />
              </a>
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 dark-glass-tile text-lighttext font-semibold text-xs rounded-[3px] transition-colors"
              >
                <Github size={14} />
                <span>Source Code</span>
              </a>
            )}

            {project.isConfidential && project.confidentialityNote && (
              <div className="w-full p-3.5 dark-glass-tile rounded-[4px] text-lighttext-muted text-xs">
                {project.confidentialityNote}
              </div>
            )}
          </div>
        </div>

        {/* Case Study */}
        <div className="space-y-12">
          <section className="space-y-3">
            <div className="font-mono text-xs text-saffron uppercase tracking-wider font-medium">
              01 · Problem &amp; Objective
            </div>
            <h2 className="font-display text-2xl font-bold text-lighttext">
              The Engineering Challenge
            </h2>
            <p className="text-lighttext-muted leading-relaxed text-sm sm:text-base">
              {project.problem}
            </p>
          </section>

          <section className="space-y-4">
            <div className="font-mono text-xs text-saffron uppercase tracking-wider font-medium">
              02 · Architecture &amp; Design
            </div>
            <h2 className="font-display text-2xl font-bold text-lighttext">
              Technical Implementation
            </h2>
            <p className="text-lighttext-muted leading-relaxed text-sm sm:text-base">
              {project.solution}
            </p>

            {project.id === 'viveka' && (
              <div className="my-6 space-y-3">
                <div className="text-xs font-mono text-lighttext-muted flex items-center justify-between">
                  <span className="uppercase text-saffron font-semibold flex items-center gap-1.5">
                    <Zap size={13} />
                    <span>Interactive Dual System Simulator</span>
                  </span>
                  <span>React 18 Engine</span>
                </div>
                <VivekaDualSystemVisual />
              </div>
            )}

            {project.id === 'viveka' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div className="p-5 dark-glass-tile rounded-[4px] space-y-3">
                  <div className="font-display font-bold text-sm text-lighttext flex items-center gap-2">
                    <Wheat size={16} className="text-saffron" />
                    <span>Subsystem A: Kisan Mobile App (PWA)</span>
                  </div>
                  <p className="text-lighttext-muted text-xs leading-relaxed">
                    Designed for farmers in hillside fields with 1-tap mobile installation, service worker offline query caching, browser Web Speech API audio capture with Pahari LID classifier (Garhwali/Kumaoni/Hindi), G2P dialect normalization, DEM altitude geocoding, and live Open-Meteo 72h weather forecasts.
                  </p>
                  <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
                    <span className="px-2 py-0.5 bg-white/[0.06] rounded-[2px] text-saffron">PWA Service Worker</span>
                    <span className="px-2 py-0.5 bg-white/[0.06] rounded-[2px] text-saffron">dialect_adapter.py</span>
                    <span className="px-2 py-0.5 bg-white/[0.06] rounded-[2px] text-saffron">DEM Elevation</span>
                  </div>
                </div>

                <div className="p-5 dark-glass-tile rounded-[4px] space-y-3">
                  <div className="font-display font-bold text-sm text-lighttext flex items-center gap-2">
                    <BookOpen size={16} className="text-saffron" />
                    <span>Subsystem B: Shodh Monograph Portal</span>
                  </div>
                  <p className="text-lighttext-muted text-xs leading-relaxed">
                    Institutional research monograph with 4-quadrant epistemic evidence sorting (Supporting, Conflicting, Contextual, Unknowns), 5-stage decision simulator, Panchayat field governance review suite, Recharts analytics, and Cloud PostgreSQL on Supabase configured with connection pooling.
                  </p>
                  <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
                    <span className="px-2 py-0.5 bg-white/[0.06] rounded-[2px] text-saffron">4-Quadrant Sorting</span>
                    <span className="px-2 py-0.5 bg-white/[0.06] rounded-[2px] text-saffron">Cloud PostgreSQL</span>
                    <span className="px-2 py-0.5 bg-white/[0.06] rounded-[2px] text-saffron">Multi-LLM Failover</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 dark-glass-tile rounded-[4px] space-y-2">
                  <div className="font-display font-bold text-sm text-lighttext flex items-center gap-2">
                    <Cpu size={15} className="text-saffron" />
                    <span>Pipeline &amp; Processing Engine</span>
                  </div>
                  <p className="text-lighttext-muted text-xs leading-relaxed">
                    Engineered with specialized algorithmic pipelines for high throughput, clean preprocessing, and reproducible validation.
                  </p>
                </div>

                <div className="p-5 dark-glass-tile rounded-[4px] space-y-2">
                  <div className="font-display font-bold text-sm text-lighttext flex items-center gap-2">
                    <Database size={15} className="text-saffron" />
                    <span>Data Ingestion &amp; Integrity</span>
                  </div>
                  <p className="text-lighttext-muted text-xs leading-relaxed">
                    Strict schema enforcement, normalized relational tables, and automated sanitization across execution runs.
                  </p>
                </div>
              </div>
            )}
          </section>

          <section className="space-y-3">
            <div className="font-mono text-xs text-saffron uppercase tracking-wider font-medium">
              03 · Technical Stack
            </div>
            <div className="flex flex-wrap gap-2 font-mono text-xs">
              {project.tags.map((t) => (
                <span key={t} className="px-3 py-1 dark-glass-tile rounded-[3px] text-lighttext">
                  {t}
                </span>
              ))}
            </div>
          </section>

          <section className="space-y-4">
            <div className="font-mono text-xs text-saffron uppercase tracking-wider font-medium">
              04 · Measurable Results
            </div>
            <h2 className="font-display text-2xl font-bold text-lighttext">
              Performance &amp; Benchmarks
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {project.results.map((res) => (
                <div key={res.metricName} className="p-4 dark-glass-tile rounded-[4px]">
                  <div className="text-[11px] font-mono text-lighttext-muted">{res.metricName}</div>
                  <div className="font-display text-base font-bold text-saffron mt-1">{res.metricValue}</div>
                </div>
              ))}
            </div>

            {project.id === 'viveka' && (
              <div className="mt-6 p-5 dark-glass-tile rounded-[4px] space-y-4 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-lighttext/15">
                  <span className="font-semibold text-lighttext flex items-center gap-2">
                    <CheckCircle2 size={15} className="text-saffron" />
                    <span>Pipeline Latency Profile (117 Automated Tests Passing)</span>
                  </span>
                  <span className="font-mono text-[11px] text-lighttext-muted">Python 3.11 · Supabase</span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-lighttext/15 text-[11px] font-mono text-lighttext-muted uppercase">
                        <th className="py-2 pr-4">Pipeline Stage</th>
                        <th className="py-2 px-4">Observed Latency</th>
                        <th className="py-2 pl-4">Conditions &amp; Details</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-lighttext/10 text-lighttext-muted">
                      <tr>
                        <td className="py-2.5 pr-4 font-medium text-lighttext">Local SQL Evidence Search</td>
                        <td className="py-2.5 px-4 font-mono text-saffron font-medium">35 – 55 ms</td>
                        <td className="py-2.5 pl-4">58 curated records &amp; 21 institutional sources</td>
                      </tr>
                      <tr>
                        <td className="py-2.5 pr-4 font-medium text-lighttext">Pahari LID Dialect Classifier</td>
                        <td className="py-2.5 px-4 font-mono text-saffron font-medium">8 – 14 ms</td>
                        <td className="py-2.5 pl-4">TF-IDF n-grams + Logistic Regression on CPU</td>
                      </tr>
                      <tr>
                        <td className="py-2.5 pr-4 font-medium text-lighttext">Groq LLaMA-3.3-70B Inference</td>
                        <td className="py-2.5 px-4 font-mono text-saffron font-medium">820 – 1,450 ms</td>
                        <td className="py-2.5 pl-4">Average across 20 prompts with strict JSON schema parsing</td>
                      </tr>
                      <tr>
                        <td className="py-2.5 pr-4 font-medium text-lighttext">Gemini Flash Lite Failover</td>
                        <td className="py-2.5 px-4 font-mono text-saffron font-medium">1,850 – 2,400 ms</td>
                        <td className="py-2.5 pl-4">Automated secondary route on timeout or 429 quota</td>
                      </tr>
                      <tr>
                        <td className="py-2.5 pr-4 font-medium text-lighttext">PWA Service Worker Retrieval</td>
                        <td className="py-2.5 px-4 font-mono text-saffron font-medium">12 – 25 ms</td>
                        <td className="py-2.5 pl-4">Cached query responses in offline airplane mode</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </section>

          {project.challenges && project.challenges.length > 0 && (
            <section className="space-y-4">
              <div className="font-mono text-xs text-saffron uppercase tracking-wider font-medium">
                05 · Challenges &amp; Resolutions
              </div>
              <div className="space-y-3">
                {project.challenges.map((c, i) => (
                  <div
                    key={i}
                    className="p-4 dark-glass-tile rounded-[4px] flex items-start gap-3 text-sm text-lighttext-muted leading-relaxed"
                  >
                    <span className="text-saffron font-mono text-xs font-semibold mt-0.5">0{i + 1}</span>
                    <span>{c}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          <section className="space-y-2 pt-6 border-t border-lighttext/15">
            <div className="font-mono text-xs text-lighttext-muted uppercase tracking-wider font-medium">
              06 · Future Iterations
            </div>
            <p className="text-lighttext-muted text-sm leading-relaxed">
              {project.futureImprovements ||
                'Containerized microservice deployment, automated CI/CD evaluation benchmarks, and streaming pipeline telemetry.'}
            </p>
          </section>
        </div>

        <div className="pt-8 border-t border-lighttext/15 flex items-center justify-between text-xs font-mono">
          <a
            href="#/#projects"
            className="inline-flex items-center gap-1.5 text-lighttext-muted hover:text-lighttext transition-colors"
          >
            <ArrowLeft size={14} />
            <span>All projects</span>
          </a>

          <a
            href="#/#contact"
            className="inline-flex items-center gap-1 text-saffron hover:underline"
          >
            <span>Discuss project</span>
            <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </div>
  );
};
