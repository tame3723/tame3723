import React from 'react';
import { educationList } from '../data/education';
import { Award, GraduationCap } from 'lucide-react';

export const Education: React.FC = () => {
  return (
    <div className="space-y-6">
      {educationList.map((item, idx) => (
        <div
          key={idx}
          className="bg-surface/80 border border-line rounded-xl p-6 space-y-4 hover:border-line-hover transition-colors font-mono text-xs"
        >
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-line text-content-muted">
            <span className="text-cyan font-bold uppercase tracking-wider text-[11px] flex items-center gap-1.5">
              <GraduationCap size={14} />
              <span>{item.period}</span>
            </span>
            <span className="text-content-primary font-bold text-sm bg-surface-elevated px-2.5 py-0.5 rounded border border-line">
              {item.score} <span className="text-content-muted font-normal text-[10px]">({item.scoreLabel})</span>
            </span>
          </div>

          {/* Degree & Institution */}
          <div className="space-y-1">
            <h3 className="text-base sm:text-lg font-bold text-content-primary font-sans">
              {item.degree}
            </h3>
            <div className="text-xs text-content-secondary font-sans">
              {item.institution}
            </div>
            {item.specialization && (
              <div className="text-xs text-cyan font-mono pt-0.5">
                Specialization: {item.specialization}
                {item.minor && <span> · Minor: {item.minor}</span>}
              </div>
            )}
          </div>

          {/* Highlights */}
          {item.highlights && item.highlights.length > 0 && (
            <ul className="space-y-1.5 font-sans text-xs text-content-secondary list-disc list-outside pl-4 pt-1">
              {item.highlights.map((h, hIdx) => (
                <li key={hIdx}>{h}</li>
              ))}
            </ul>
          )}
        </div>
      ))}

      {/* Degree progression line: 2024 -> 2028 */}
      <div className="p-4 bg-surface/50 border border-line rounded-lg font-mono text-[11px] text-content-muted flex items-center justify-between">
        <span className="flex items-center gap-1.5 text-content-secondary">
          <Award size={13} className="text-cyan" />
          <span>CURRENT PROGRESSION</span>
        </span>
        <span className="text-cyan font-bold">2024 ───●──────── 2028 (5th SEM)</span>
      </div>
    </div>
  );
};
