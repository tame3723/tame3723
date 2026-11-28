import React from 'react';
import { IProject } from '../data/types';
import { projectsData } from '../data/projects';
import { VivekaDualSystemVisual } from './VivekaDualSystemVisual';
import { ArrowUpRight, ExternalLink, Github, Sparkles, Layers, ShieldCheck } from 'lucide-react';

interface FeaturedProjectProps {
  project?: IProject;
}

export const FeaturedProject: React.FC<FeaturedProjectProps> = ({ project: propProject }) => {
  const currentProject = propProject || projectsData.find((p) => p.id === 'viveka') || projectsData[0];

  return (
    <div className="bg-surface/90 border border-line rounded-2xl p-6 sm:p-9 space-y-7 relative overflow-hidden transition-all duration-300 hover:border-cyan/40 shadow-2xl backdrop-blur-md">
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-mono text-content-muted pb-4 border-b border-line">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-cyan font-bold tracking-widest uppercase text-xs">
            <Sparkles size={13} className="text-cyan animate-pulse" />
            FLAGSHIP ARCHITECTURE
          </span>
          <span className="text-content-faint">/</span>
          <span className="text-content-secondary font-medium">VERIFIED PRODUCTION SYSTEM</span>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-[11px] font-bold flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>LIVE PRODUCTION · VERCEL</span>
          </span>
          <span className="px-3 py-1 rounded-full bg-cyan/10 text-cyan border border-cyan/30 text-[11px] font-semibold flex items-center gap-1">
            <ShieldCheck size={11} />
            <span>AI4SDG Commended</span>
          </span>
        </div>
      </div>

      {/* Main Title & Action Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 space-y-3">
          <div className="text-xs font-mono uppercase text-cyan font-semibold tracking-wider flex items-center gap-2">
            <Layers size={13} />
            <span>{currentProject.category}</span>
          </div>

          <h3 className="text-3xl sm:text-4xl font-extrabold text-content-primary tracking-tight font-sans">
            {currentProject.name}
          </h3>

          <p className="text-base text-content-secondary leading-relaxed font-sans max-w-2xl">
            {currentProject.shortDescription}
          </p>
        </div>

        <div className="lg:col-span-4 flex flex-wrap lg:justify-end items-center gap-3 font-mono text-xs pt-2">
          {currentProject.liveUrl && (
            <a
              href={currentProject.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-cyan hover:bg-cyan-hover text-surface-deep font-bold rounded-lg transition-colors shadow-md cursor-pointer"
            >
              <span>LAUNCH LIVE DEMO</span>
              <ExternalLink size={13} />
            </a>
          )}

          {currentProject.githubUrl && (
            <a
              href={currentProject.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-surface-elevated hover:bg-line text-content-primary border border-line rounded-lg transition-colors"
            >
              <Github size={13} />
              <span>SOURCE REPO</span>
            </a>
          )}

          <a
            href={`#/project/${currentProject.id}`}
            className="inline-flex items-center gap-1 px-4 py-2.5 text-content-secondary hover:text-content-primary border border-line hover:border-line-hover rounded-lg transition-colors"
          >
            <span>CASE STUDY</span>
            <ArrowUpRight size={13} />
          </a>
        </div>
      </div>

      {/* Interactive Dual-System Visualizer */}
      <div className="pt-2">
        <VivekaDualSystemVisual />
      </div>

      {/* Technical Metrics & Results */}
      {currentProject.results && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-3 border-t border-line font-mono text-xs">
          {currentProject.results.map((res, idx) => (
            <div key={idx} className="p-3 rounded-lg bg-surface-deep border border-line/80 space-y-1">
              <div className="text-content-primary font-bold text-sm tracking-tight text-cyan">
                {res.metricValue}
              </div>
              <div className="text-[10px] text-content-muted leading-tight">
                {res.metricName}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5 pt-1">
        {currentProject.tags.map((tag) => (
          <span
            key={tag}
            className="px-2.5 py-1 rounded bg-surface-deep border border-line font-mono text-[11px] text-content-secondary"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
};
