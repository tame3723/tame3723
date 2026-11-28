import React from 'react';
import { ExternalLink, Lock } from 'lucide-react';
import { IExperience } from '../data/types';

interface ExperienceCardProps {
  exp: IExperience;
  index?: number;
}

export const ExperienceCard: React.FC<ExperienceCardProps> = ({ exp }) => {
  return (
    <div className="font-mono text-xs text-zinc-400 pl-4 border-l border-zinc-800 space-y-3 pb-8 relative group">
      {/* Tree Node Point */}
      <div className="absolute -left-[5px] top-1.5 w-2 h-2 rounded-full bg-zinc-700 group-hover:bg-emerald-400 transition-colors" />

      {/* Header: Organization and Period */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-zinc-200">
        <div className="flex items-center gap-2">
          <span className="text-sm font-bold font-sans text-zinc-100">{exp.organization}</span>
          <span className="text-zinc-600">/</span>
          <span className="text-zinc-300 font-semibold">{exp.role}</span>
        </div>
        <span className="text-zinc-500 text-[11px]">{exp.period}</span>
      </div>

      {/* Domain Tags / Metadata */}
      <div className="flex flex-wrap items-center gap-2 text-[11px]">
        <span className="text-emerald-400 font-semibold">{exp.type}</span>
        <span className="text-zinc-700">·</span>
        <span>{exp.location}</span>
        {exp.isConfidential && (
          <>
            <span className="text-zinc-700">·</span>
            <span className="inline-flex items-center gap-1 text-amber-400 bg-amber-950/30 px-1.5 py-0.5 rounded border border-amber-800/40">
              <Lock size={10} />
              <span>CONFIDENTIAL GOVT. DATA</span>
            </span>
          </>
        )}
      </div>

      {/* Confidentiality Callout */}
      {exp.isConfidential && exp.confidentialityNote && (
        <div className="p-3 bg-zinc-950 border border-zinc-800/80 rounded text-[11px] text-zinc-400 font-sans leading-relaxed">
          {exp.confidentialityNote}
        </div>
      )}

      {/* Impact Bullet Points */}
      <ul className="space-y-2 pt-1 font-sans text-xs text-zinc-400 leading-relaxed">
        {exp.bullets.map((bullet, idx) => (
          <li key={idx} className="flex items-start gap-2.5">
            <span className="text-zinc-600 font-mono select-none">├──</span>
            <span>{bullet}</span>
          </li>
        ))}
      </ul>

      {/* Tech Chips & Case Study Link */}
      <div className="pt-2 flex flex-wrap items-center justify-between gap-3 text-[11px]">
        <div className="flex flex-wrap gap-1.5">
          {exp.skills.map((skill) => (
            <span key={skill} className="px-2 py-0.5 bg-zinc-900 border border-zinc-800 rounded text-zinc-400">
              {skill}
            </span>
          ))}
        </div>

        {exp.projectLink && (
          <a
            href={exp.projectLink}
            className="inline-flex items-center gap-1 text-zinc-300 hover:text-white transition-colors"
          >
            <span>UUDMS CASE STUDY</span>
            <ExternalLink size={11} />
          </a>
        )}
      </div>
    </div>
  );
};
