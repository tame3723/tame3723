import React from 'react';
import { IAchievement } from '../data/types';
import { Award, ExternalLink } from 'lucide-react';

interface AchievementsCardProps {
  achievement: IAchievement;
}

export const AchievementsCard: React.FC<AchievementsCardProps> = ({ achievement }) => {
  return (
    <div className="p-4 bg-zinc-950 border border-zinc-800/80 rounded flex flex-col justify-between space-y-3 font-mono text-xs">
      <div>
        <div className="flex items-center justify-between text-zinc-500 mb-1 text-[11px]">
          <span className="uppercase">{achievement.category}</span>
          <span>{achievement.date}</span>
        </div>

        <h4 className="text-sm font-bold font-sans text-zinc-100 mb-1">
          {achievement.title}
        </h4>
        
        <div className="text-[11px] text-zinc-400 font-sans mb-2">
          {achievement.issuer}
        </div>

        <p className="text-xs text-zinc-400 font-sans leading-relaxed">
          {achievement.description}
        </p>
      </div>

      {achievement.certificateFile && (
        <div className="pt-2 border-t border-zinc-900">
          <a
            href={achievement.certificateFile}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[11px] text-emerald-400 hover:text-emerald-300 transition-colors"
          >
            <Award size={12} />
            <span>VIEW RECORD</span>
            <ExternalLink size={10} />
          </a>
        </div>
      )}
    </div>
  );
};
