import React from 'react';
import { ISkillGroup } from '../data/types';
import { Award, ExternalLink } from 'lucide-react';

interface SkillGroupProps {
  group: ISkillGroup;
}

export const SkillGroup: React.FC<SkillGroupProps> = ({ group }) => {
  return (
    <div className="py-3 border-b border-zinc-800/80 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 font-mono text-xs">
      <div className="flex items-center gap-3">
        <span className="font-bold text-zinc-300 tracking-wider uppercase min-w-[140px]">
          {group.category}
        </span>
        <div className="flex flex-wrap gap-x-2.5 gap-y-1 text-zinc-400 font-sans text-sm">
          {group.skills.map((skill, idx) => (
            <span key={skill}>
              {skill}
              {idx < group.skills.length - 1 && <span className="text-zinc-600 ml-2 font-mono">·</span>}
            </span>
          ))}
        </div>
      </div>

      {group.certificate && (
        <a
          href={group.certificate.fileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-[11px] text-zinc-500 hover:text-emerald-400 transition-colors shrink-0"
        >
          <Award size={12} />
          <span>CERTIFICATE</span>
          <ExternalLink size={10} />
        </a>
      )}
    </div>
  );
};
