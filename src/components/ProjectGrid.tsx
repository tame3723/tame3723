import React from 'react';
import { ProjectCard } from './ProjectCard';
import { IProject } from '../data/types';
import { ArrowUpRight, ExternalLink, Github, Sparkles } from 'lucide-react';
import { EduPredictPipelineVisual } from './EduPredictPipelineVisual';

interface ProjectGridProps {
  projects: IProject[];
}

export const ProjectGrid: React.FC<ProjectGridProps> = ({ projects }) => {
  const featured = projects.find((p) => p.featured) || projects[0];
  const others = projects.filter((p) => p.id !== featured.id);

  return (
    <div className="space-y-10">
      {/* 1. Large Featured Project Product-Launch Showcase */}
      <div className="subtle-card p-7 sm:p-9 border border-zinc-700/80 bg-zinc-900/30 relative overflow-hidden">
        <div className="flex items-center justify-between text-xs font-mono text-zinc-400 mb-6 pb-4 border-b border-zinc-800">
          <span className="inline-flex items-center gap-1.5 text-emerald-400 font-bold tracking-widest uppercase">
            <Sparkles size={13} />
            FEATURED PROJECT
          </span>
          <span className="text-zinc-500">01 / ML ENSEMBLE SYSTEM</span>
        </div>

        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-3">
              <h3 className="text-3xl sm:text-4xl font-extrabold text-zinc-100 tracking-tight">
                {featured.name}
              </h3>
              <p className="text-base text-zinc-300 leading-relaxed max-w-2xl font-sans">
                {featured.shortDescription}
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-wrap lg:justify-end items-center gap-3 font-mono text-xs pt-1">
              {featured.liveUrl && (
                <a
                  href={featured.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-zinc-100 hover:bg-white text-zinc-900 font-bold rounded transition-colors"
                >
                  <span>LAUNCH DEMO</span>
                  <ExternalLink size={13} />
                </a>
              )}

              {featured.githubUrl && (
                <a
                  href={featured.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-800 rounded transition-colors"
                >
                  <Github size={13} />
                  <span>CODE</span>
                </a>
              )}

              <a
                href={`#/project/${featured.id}`}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-800 rounded transition-colors"
              >
                <span>CASE STUDY</span>
                <ArrowUpRight size={13} />
              </a>
            </div>
          </div>

          {/* Interactive 3D/SVG Data Flow Pipeline */}
          <EduPredictPipelineVisual />

          {/* Telemetry Metrics & Stack */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 font-mono text-xs">
            {featured.results.map((res) => (
              <div key={res.metricName} className="p-3 bg-zinc-950/80 border border-zinc-800 rounded">
                <div className="text-[10px] text-zinc-500 uppercase">{res.metricName}</div>
                <div className="text-sm font-bold text-zinc-200 mt-0.5">{res.metricValue}</div>
              </div>
            ))}
          </div>

          <div className="text-xs font-mono text-zinc-400 flex flex-wrap gap-2 pt-2 border-t border-zinc-800/80">
            <span className="text-zinc-500 mr-1 font-semibold uppercase text-[10px] self-center">Stack:</span>
            {featured.tags.map((t) => (
              <span key={t} className="px-2.5 py-0.5 bg-zinc-900 rounded text-zinc-300 border border-zinc-800">
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* 2. Grid of Supporting Systems */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {others.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index + 1} />
        ))}
      </div>
    </div>
  );
};
