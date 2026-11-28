import React, { useState } from 'react';
import { IProject } from '../data/types';
import { ArrowUpRight, ExternalLink, Github, Lock, ShieldCheck } from 'lucide-react';
import { CertificateModal } from './CertificateModal';

interface ProjectCardProps {
  project: IProject;
  index: number;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isCertModalOpen, setIsCertModalOpen] = useState(false);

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
    <>
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `perspective(1000px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`,
          transition: 'transform 0.2s ease-out, border-color 0.25s ease, box-shadow 0.25s ease',
        }}
        className="bg-surface/85 border border-line rounded-2xl p-6 sm:p-7 flex flex-col justify-between space-y-6 hover:border-cyan/40 hover:shadow-xl hover:shadow-cyan/5 transition-all group backdrop-blur-md"
      >
        <div className="space-y-4">
          {/* Card header */}
          <div className="flex items-center justify-between text-xs font-mono text-content-muted">
            <div className="flex items-center gap-2">
              {project.id === 'uudms' && (
                <img
                  src="./assets/images/UPCL_logo.png"
                  alt="UPCL Logo"
                  className="w-5 h-5 rounded-full object-contain"
                />
              )}
              <span className="text-cyan font-semibold uppercase text-[11px] tracking-wide">
                {project.category}
              </span>
            </div>
            <span className="text-content-faint">0{index + 1}</span>
          </div>

          {/* Title */}
          <h4 className="text-2xl font-bold text-content-primary tracking-tight font-sans">
            {project.name}
          </h4>

          {/* Short Description */}
          <p className="text-xs sm:text-sm text-content-secondary leading-relaxed font-sans">
            {project.shortDescription}
          </p>

          {/* Confidential Notice for UPCL */}
          {project.isConfidential && (
            <div className="p-3.5 bg-surface-elevated/80 border border-cyan/20 rounded-xl text-xs font-mono text-content-secondary space-y-2">
              <div className="flex items-center gap-2 text-cyan font-bold text-[11px]">
                <Lock size={12} />
                <span>CONFIDENTIAL ENTERPRISE UTILITY (UPCL)</span>
              </div>
              <p className="text-[11px] text-content-muted leading-relaxed">
                Source code & internal datasets protected under state utility policies. Verified by official UPCL Superintending Engineer certificate.
              </p>
              <button
                onClick={() => setIsCertModalOpen(true)}
                className="mt-1 inline-flex items-center gap-1.5 px-3 py-1 rounded bg-cyan/10 hover:bg-cyan/20 border border-cyan/30 text-cyan text-[11px] font-semibold transition-colors cursor-pointer"
              >
                <ShieldCheck size={12} />
                <span>Inspect UPCL Certificate</span>
              </button>
            </div>
          )}
        </div>

        {/* Footer tags and links */}
        <div className="space-y-4 pt-4 border-t border-line">
          <div className="flex flex-wrap gap-1.5 font-mono text-[10px]">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-0.5 bg-surface-elevated border border-line rounded text-content-muted"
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
                  className="text-content-muted hover:text-content-primary transition-colors flex items-center gap-1 text-xs"
                  aria-label="Source code"
                >
                  <Github size={14} />
                  <span className="hidden sm:inline">Repo</span>
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan hover:underline transition-colors flex items-center gap-1 text-xs font-semibold"
                  aria-label="Live preview"
                >
                  <ExternalLink size={14} />
                  <span>Live Demo</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Certificate Modal for UPCL */}
      {isCertModalOpen && (
        <CertificateModal
          isOpen={isCertModalOpen}
          onClose={() => setIsCertModalOpen(false)}
          title="UPCL Official Technical Internship Certificate"
          issuer="Uttarakhand Power Corporation Limited (State Power Utility)"
          fileUrl="./assets/certificates/UPCL_Internship_Certificate_Tanishk_Sharma.pdf"
          date="June – July 2025"
        />
      )}
    </>
  );
};
