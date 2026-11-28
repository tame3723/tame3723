import React, { useState } from 'react';
import { IProject } from '../data/types';
import { ArrowUpRight, ExternalLink, Github, Lock } from 'lucide-react';

interface ProjectCardProps {
  project: IProject;
  index: number;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 4;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -4;
    setTilt({ x, y });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`,
        transition: 'transform 0.2s ease-out, border-color 0.25s ease, box-shadow 0.25s ease',
      }}
      className="bg-surface/80 border border-line rounded-xl p-6 flex flex-col justify-between space-y-6 hover:border-cyan/40 hover:shadow-xl hover:shadow-cyan/5 transition-all group"
    >
      <div className="space-y-4">
        {/* Card header */}
        <div className="flex items-center justify-between text-xs font-mono text-content-muted">
          <div className="flex items-center gap-2">
            {project.id === 'uudms' && (
              <img
                src="./assets/images/UPCL_logo.png"
                alt="UPCL"
                className="w-5 h-5 rounded-full object-contain"
              />
            )}
            <span className="text-cyan font-semibold uppercase text-[11px]">
              {project.category}
            </span>
          </div>
          <span className="text-content-faint">0{index + 1}</span>
        </div>

        {/* Title */}
        <h4 className="text-xl font-bold text-content-primary tracking-tight">
          {project.name}
        </h4>

        {/* Short Description */}
        <p className="text-xs text-content-secondary leading-relaxed font-sans">
          {project.shortDescription}
        </p>

        {/* Confidential Notice */}
        {project.isConfidential && (
          <div className="p-3 bg-surface-elevated/80 border border-line rounded text-[11px] font-mono text-content-secondary flex items-start gap-2">
            <Lock size={13} className="text-cyan shrink-0 mt-0.5" />
            <span className="leading-relaxed">
              Confidential Enterprise System: Developed at UPCL under state utility policy.
            </span>
          </div>
        )}
      </div>

      {/* Footer tags and links */}
      <div className="space-y-4 pt-4 border-t border-line">
        <div className="flex flex-wrap gap-1.5 font-mono text-[10px]">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 bg-surface-elevated border border-line rounded text-content-muted"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between font-mono text-xs pt-1">
          <a
            href={`#/project/${project.id}`}
            className="inline-flex items-center gap-1 text-content-primary hover:text-cyan transition-colors font-semibold"
          >
            <span>CASE STUDY</span>
            <ArrowUpRight size={13} />
          </a>

          <div className="flex items-center gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-content-muted hover:text-content-primary transition-colors"
                aria-label="Source code"
              >
                <Github size={14} />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-content-muted hover:text-content-primary transition-colors"
                aria-label="Live preview"
              >
                <ExternalLink size={14} />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
