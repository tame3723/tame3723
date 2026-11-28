import React, { useState } from 'react';
import { IProject } from '../data/types';
import { ChevronDown, ChevronUp, Github, ArrowUpRight } from 'lucide-react';

interface ProjectArchiveProps {
  projects: IProject[];
}

export const ProjectArchive: React.FC<ProjectArchiveProps> = ({ projects }) => {
  const [isOpen, setIsOpen] = useState(false);
  const archivedProjects = projects.filter((p) => p.archived);

  if (archivedProjects.length === 0) return null;

  return (
    <div className="pt-6 border-t border-line font-mono text-xs">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-4 bg-surface/50 border border-line rounded hover:border-line-hover text-content-secondary hover:text-content-primary transition-colors cursor-pointer"
      >
        <span className="font-semibold uppercase tracking-wider text-[11px] flex items-center gap-2">
          <span>PROJECT ARCHIVE & SECONDARY WORK</span>
          <span className="px-1.5 py-0.2 bg-surface-elevated text-cyan rounded text-[10px]">
            {archivedProjects.length}
          </span>
        </span>
        {isOpen ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
      </button>

      {isOpen && (
        <div className="mt-4 space-y-4">
          {archivedProjects.map((p) => (
            <div
              key={p.id}
              className="p-5 bg-surface/40 border border-line rounded space-y-3"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <span className="text-[10px] text-cyan uppercase block">{p.category}</span>
                  <h5 className="text-base font-bold text-content-primary mt-0.5">{p.name}</h5>
                </div>

                <div className="flex items-center gap-3">
                  {p.githubUrl && (
                    <a
                      href={p.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-content-secondary hover:text-content-primary"
                    >
                      <Github size={13} />
                      <span>CODE</span>
                    </a>
                  )}
                  <a
                    href={`#/project/${p.id}`}
                    className="inline-flex items-center gap-1 text-cyan hover:underline"
                  >
                    <span>DETAILS</span>
                    <ArrowUpRight size={12} />
                  </a>
                </div>
              </div>

              <p className="text-content-secondary font-sans text-xs leading-relaxed">
                {p.shortDescription}
              </p>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="px-2 py-0.5 bg-surface-elevated border border-line rounded text-content-muted text-[10px]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
