import React, { useState } from 'react';
import { ArrowUpRight, ExternalLink, Github, Lock, ShieldCheck, Wheat, BookOpen } from 'lucide-react';
import { IProject } from '../data/types';
import { CertificateModal } from './CertificateModal';
import { Reveal } from './Reveal';

interface ProjectGridProps {
  projects: IProject[];
}

export const ProjectGrid: React.FC<ProjectGridProps> = ({ projects }) => {
  const [certOpen, setCertOpen] = useState(false);
  const [vivekaTab, setVivekaTab] = useState<'kisan' | 'shodh'>('kisan');

  const featured = projects.find((p) => p.featured) || projects[0];
  const supporting = projects.filter((p) => p.id !== featured.id);

  return (
    <section id="projects" className="scroll-mt-24 space-y-10">
      <div className="space-y-2">
        <div className="inline-flex items-center gap-3 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-saffron-deep">
          <span className="w-[22px] h-px bg-saffron-deep" />
          <span>02 / Selected Work</span>
        </div>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
          <h2 className="font-display text-[clamp(34px,5.2vw,60px)] font-semibold tracking-[-0.065em] leading-[0.98] text-darkink">
            FEATURED <span className="text-saffron-deep">PROJECTS.</span>
          </h2>
          <p className="text-xs sm:text-sm text-darkink-muted max-w-sm">
            Systems across decision intelligence, utility infrastructure, large-scale NLP, and distributed Java networking.
          </p>
        </div>
      </div>

      {/* Flagship Card: VIVEKA */}
      <Reveal>
        <article className="light-sheet-tile rounded-[5px] p-5 sm:p-7 transition-all duration-200 hover:-translate-y-1">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[2px] bg-emerald-700/10 border border-emerald-700/25 text-emerald-800 text-[10px] font-mono uppercase tracking-wider font-semibold">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-700 animate-pulse" />
                      <span>Live on Vercel</span>
                    </span>
                    <span className="px-2.5 py-0.5 rounded-[2px] bg-saffron-deep/10 border border-saffron-deep/25 text-saffron-deep text-[10px] font-mono uppercase tracking-wider font-semibold">
                      AI4SDG Commended
                    </span>
                  </div>
                  <span className="font-mono text-xs text-darkink-faint">01</span>
                </div>

                <h3 className="font-display text-2xl sm:text-[32px] font-bold tracking-[-0.05em] leading-[1.06] text-darkink">
                  <a href={`#/project/${featured.id}`} className="hover:text-saffron-deep transition-colors">
                    {featured.name}
                  </a>
                </h3>

                <p className="text-[13px] sm:text-sm text-darkink-muted leading-relaxed">
                  {featured.shortDescription}
                </p>

                <ul className="space-y-1.5 text-xs text-darkink-muted pt-1">
                  {featured.results.slice(0, 3).map((res) => (
                    <li key={res.metricName} className="flex items-start gap-2">
                      <span className="text-saffron-deep font-mono">↗</span>
                      <span>
                        <strong className="text-darkink font-medium">{res.metricValue}</strong> — {res.metricName}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3 pt-2">
                <div className="flex flex-wrap gap-1.5">
                  {featured.tags.slice(0, 6).map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded-[2px] bg-darkink/[0.06] border border-darkink/10 text-darkink-muted font-mono text-[10px]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href={`#/project/${featured.id}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[3px] bg-darkink hover:bg-saffron-deep text-sheet text-xs font-semibold transition-colors"
                  >
                    <span>Case Study</span>
                    <ArrowUpRight size={13} />
                  </a>

                  {featured.liveUrl && (
                    <a
                      href={featured.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[3px] border border-darkink/20 hover:border-saffron-deep text-darkink hover:text-saffron-deep text-xs font-semibold transition-colors"
                    >
                      <span>Live Demo</span>
                      <ExternalLink size={12} />
                    </a>
                  )}

                  {featured.githubUrl && (
                    <a
                      href={featured.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-2 text-darkink-muted hover:text-darkink text-xs font-semibold transition-colors"
                    >
                      <Github size={13} />
                      <span>Code</span>
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* Right Dark Console Subsystem Preview */}
            <div className="lg:col-span-5 bg-obsidian text-lighttext rounded-[4px] p-4 flex flex-col justify-between gap-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-wider text-lighttext-muted">
                  Dual-Engine Architecture
                </span>
                <div className="inline-flex rounded-[2px] bg-white/10 p-0.5">
                  <button
                    type="button"
                    onClick={() => setVivekaTab('kisan')}
                    className={`px-2.5 py-1 rounded-[2px] text-[10px] font-mono uppercase transition-colors cursor-pointer flex items-center gap-1 ${
                      vivekaTab === 'kisan'
                        ? 'bg-saffron text-obsidian font-semibold'
                        : 'text-lighttext-muted hover:text-lighttext'
                    }`}
                  >
                    <Wheat size={11} />
                    <span>Kisan PWA</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setVivekaTab('shodh')}
                    className={`px-2.5 py-1 rounded-[2px] text-[10px] font-mono uppercase transition-colors cursor-pointer flex items-center gap-1 ${
                      vivekaTab === 'shodh'
                        ? 'bg-saffron text-obsidian font-semibold'
                        : 'text-lighttext-muted hover:text-lighttext'
                    }`}
                  >
                    <BookOpen size={11} />
                    <span>Shodh</span>
                  </button>
                </div>
              </div>

              {vivekaTab === 'kisan' ? (
                <div className="rounded-[3px] bg-white/[0.05] border border-white/10 p-3.5 space-y-2.5 flex-1">
                  <div className="text-xs font-semibold text-saffron">
                    Kisan Mobile App · Offline &amp; Voice First
                  </div>
                  <p className="text-xs text-lighttext-muted leading-relaxed">
                    Service Worker offline caching, Web Speech intake with G2P phonetic normalization for Garhwali/Kumaoni/Hindi, DEM elevation lookup, and Open-Meteo 72h weather alerts.
                  </p>
                  <div className="p-2.5 rounded-[2px] bg-black/40 font-mono text-[10px] text-lighttext-muted border border-white/5">
                    <span className="text-saffron">Garhwali: </span>
                    <span className="text-lighttext">
                      &ldquo;myaar gaun ma paani ni cha, naula sukhan baithige&rdquo;
                    </span>
                  </div>
                </div>
              ) : (
                <div className="rounded-[3px] bg-white/[0.05] border border-white/10 p-3.5 space-y-2.5 flex-1">
                  <div className="text-xs font-semibold text-saffron">
                    Shodh Monograph Portal · Epistemic Retrieval
                  </div>
                  <p className="text-xs text-lighttext-muted leading-relaxed">
                    Maps 58 curated records and 21 institutional citations across Supporting, Conflicting, Contextual, and Unknown quadrants over Cloud PostgreSQL and multi-LLM failover.
                  </p>
                  <div className="grid grid-cols-2 gap-2 font-mono text-[10px]">
                    <div className="p-2 rounded-[2px] bg-black/40 text-lighttext border border-white/5">
                      DB Search: &lt; 55ms
                    </div>
                    <div className="p-2 rounded-[2px] bg-black/40 text-lighttext border border-white/5">
                      Tests: 117 Passing
                    </div>
                  </div>
                </div>
              )}

              <a
                href={`#/project/${featured.id}`}
                className="text-center text-[11px] font-mono text-saffron hover:underline"
              >
                Open full simulator in Case Study →
              </a>
            </div>
          </div>
        </article>
      </Reveal>

      {/* Equal 2×2 Grid for UUDMS, TechSphere, Graph Coloring & NexusChat */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {supporting.map((project, idx) => (
          <Reveal key={project.id} delay={idx * 0.04} className="h-full">
            <article className="h-full light-sheet-tile rounded-[5px] p-5 sm:p-6 transition-all duration-200 hover:-translate-y-1 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    {project.id === 'uudms' && (
                      <img
                        src="./assets/images/UPCL_logo.png"
                        alt="UPCL"
                        className="w-4 h-4 rounded-full object-contain shrink-0"
                      />
                    )}
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-saffron-deep font-semibold truncate">
                      {project.category.split('·')[0].trim()}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {project.isConfidential && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-[2px] bg-darkink/[0.06] text-darkink-muted text-[10px] font-mono">
                        <Lock size={9} />
                        <span>Confidential</span>
                      </span>
                    )}
                    <span className="font-mono text-xs text-darkink-faint">0{idx + 2}</span>
                  </div>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-bold tracking-[-0.045em] leading-[1.1] text-darkink">
                  <a href={`#/project/${project.id}`} className="hover:text-saffron-deep transition-colors">
                    {project.name}
                  </a>
                </h3>

                <p className="text-[13px] text-darkink-muted leading-relaxed">
                  {project.shortDescription}
                </p>

                {project.results && project.results.length > 0 && (
                  <ul className="space-y-1 text-xs text-darkink-muted pt-0.5">
                    {project.results.slice(0, 2).map((res) => (
                      <li key={res.metricName} className="flex items-start gap-1.5">
                        <span className="text-saffron-deep font-mono">↗</span>
                        <span>
                          <strong className="text-darkink font-medium">{res.metricValue}</strong> · {res.metricName}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="mt-auto space-y-3 pt-3 border-t border-darkink/10">
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.slice(0, 5).map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded-[2px] bg-darkink/[0.06] border border-darkink/10 text-darkink-muted font-mono text-[10px]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
                  <a
                    href={`#/project/${project.id}`}
                    className="inline-flex items-center gap-1 text-darkink hover:text-saffron-deep transition-colors"
                  >
                    <span>Case Study</span>
                    <ArrowUpRight size={13} />
                  </a>

                  <div className="flex items-center gap-3 text-darkink-muted">
                    {project.isConfidential && (
                      <button
                        type="button"
                        onClick={() => setCertOpen(true)}
                        className="inline-flex items-center gap-1 text-saffron-deep hover:underline cursor-pointer"
                      >
                        <ShieldCheck size={13} />
                        <span>Certificate</span>
                      </button>
                    )}

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 hover:text-darkink transition-colors"
                      >
                        <Github size={12} />
                        <span>Code</span>
                      </a>
                    )}

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-saffron-deep hover:underline"
                      >
                        <span>Live Demo</span>
                        <ExternalLink size={11} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <CertificateModal
        isOpen={certOpen}
        onClose={() => setCertOpen(false)}
        title="UPCL Official Technical Internship Certificate (UUDMS)"
        issuer="Uttarakhand Power Corporation Limited (O/o-SE IT)"
        fileUrl="./assets/certificates/UPCL_Internship_Certificate_Tanishk_Sharma.pdf"
        date="June – July 2026"
      />
    </section>
  );
};
