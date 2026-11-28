import React from 'react';
import { educationList } from '../data/education';

export const EducationCard: React.FC = () => {
  return (
    <div className="space-y-6 font-mono text-xs">
      {educationList.map((item) => (
        <div key={item.institution} className="p-5 bg-zinc-950 border border-zinc-800/80 rounded space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="text-base font-bold font-sans text-zinc-100">{item.institution}</h4>
            <span className="text-zinc-500">{item.period}</span>
          </div>

          <div className="text-sm font-sans text-zinc-300 font-medium">
            {item.degree}
            {item.specialization && <span> — <strong className="text-zinc-200">{item.specialization}</strong></span>}
          </div>

          {item.minor && (
            <div className="text-zinc-400 text-xs font-mono">
              Minor — {item.minor}
            </div>
          )}

          <div className="pt-2 flex items-center justify-between border-t border-zinc-900 text-zinc-400">
            <span>{item.scoreLabel}: <strong className="text-emerald-400 font-mono">{item.score}</strong></span>
            {item.highlights && item.highlights[0] && (
              <span className="text-zinc-500 text-[11px] font-sans">{item.highlights[0]}</span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};
