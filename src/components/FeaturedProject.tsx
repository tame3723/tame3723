import React, { useState } from 'react';
import { IProject } from '../data/types';
import { projectsData } from '../data/projects';
import { PipelineVisual } from './PipelineVisual';
import { VivekaDualSystemVisual } from './VivekaDualSystemVisual';
import { ArrowUpRight, ExternalLink, Github, Sparkles, Layers, Cpu } from 'lucide-react';

interface FeaturedProjectProps {
  project?: IProject;
}

export const FeaturedProject: React.FC<FeaturedProjectProps> = ({ project: initialProject }) => {
  const featuredList = projectsData.filter((p) => p.featured);
  const defaultProject = initialProject || featuredList[0] || projectsData[0];
  const [selectedProjectId, setSelectedProjectId] = useState<string>(defaultProject.id);

  const currentProject = featuredList.find((p) => p.id === selectedProjectId) || defaultProject;

  return (
    <div className="bg-surface/90 border border-line rounded-xl p-6 sm:p-9 space-y-7 relative overflow-hidden transition-all duration-300 hover:border-line-hover shadow-2xl">
      {/* Header bar with Flagship Selector */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-mono text-content-muted pb-4 border-b border-line">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-cyan font-bold tracking-widest uppercase text-xs">
            <Sparkles size={13} className="text-cyan animate-pulse" />
            FLAGSHIP SYSTEMS
          </span>
          <span className="text-content-faint">/</span>
          <span className="text-content-secondary font-medium">RECRUITER SPOTLIGHT</span>
        </div>

        {/* Flagship Toggle Pills */}
        <div className="flex items-center gap-1 bg-surface-deep p-1 rounded-lg border border-line">
          {featuredList.map((fp, idx) => {
            const isSelected = fp.id === currentProject.id;
            return (
              <button
                key={fp.id}
                onClick={() => setSelectedProjectId(fp.id)}
                className={`px-3 py-1.5 rounded text-[11px] font-bold tracking-wider uppercase transition-all flex items-center gap-1.5 cursor-pointer ${
                  isSelected
                    ? 'bg-cyan text-surface-deep shadow-sm'
                    : 'text-content-muted hover:text-content-primary hover:bg-surface'
                }`}
              >
                {fp.id === 'viveka' ? <Layers size={12} /> : <Cpu size={12} />}
                <span>0{idx + 1} / {fp.id === 'viveka' ? 'VIVEKA' : 'EDUPREDICT'}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Title & Action Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 space-y-3">
          <div className="text-xs font-mono uppercase text-cyan font-semibold tracking-wider flex items-center gap-2">
            <span>{currentProject.category}</span>
            {currentProject.id === 'viveka' && (
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold">
                LIVE PRODUCTION
              </span>
            )}
          </div>

          <h3 className="text-3xl sm:text-4xl font-extrabold text-content-primary tracking-tight">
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
              className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-cyan hover:bg-cyan-hover text-surface-deep font-bold rounded transition-colors shadow-md"
            >
              <span>LIVE DEMO</span>
              <ExternalLink size={13} />
            </a>
          )}

          {currentProject.githubUrl && (
            <a
              href={currentProject.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-surface-elevated hover:bg-line text-content-primary border border-line rounded transition-colors"
            >
              <Github size={13} />
              <span>SOURCE</span>
            </a>
          )}

          <a
            href={`#/project/${currentProject.id}`}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-surface-elevated hover:bg-line text-content-primary border border-line rounded transition-colors"
          >
            <span>CASE STUDY</span>
            <ArrowUpRight size={13} />
          </a>
        </div>
      </div>

      {/* Dynamic Architecture Visualizer depending on project */}
      <div className="pt-2">
        {currentProject.id === 'viveka' ? (
          <VivekaDualSystemVisual />
        ) : (
          <PipelineVisual />
        )}
      </div>

      {/* Measurable Telemetry Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 pt-2 font-mono text-xs">
        {currentProject.results.map((res) => (
          <div key={res.metricName} className="p-3 bg-surface-elevated/70 border border-line rounded">
            <div className="text-[9px] text-content-muted uppercase truncate">{res.metricName}</div>
            <div className="text-xs sm:text-sm font-bold text-content-primary mt-0.5 truncate">{res.metricValue}</div>
          </div>
        ))}
      </div>

      {/* Stack Tags */}
      <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-line font-mono text-xs">
        <span className="text-[10px] text-content-muted uppercase mr-1 font-semibold">Tech Stack:</span>
        {currentProject.tags.map((tag) => (
          <span
            key={tag}
            className="px-2.5 py-1 bg-surface-elevated border border-line rounded text-content-secondary text-[11px] hover:border-cyan/40 hover:text-cyan transition-colors"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
};
