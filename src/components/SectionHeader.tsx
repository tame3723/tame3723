import React from 'react';

interface SectionHeaderProps {
  index: string;
  title: string;
  subtitle?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  index,
  title,
  subtitle,
}) => {
  return (
    <div className="space-y-3 mb-12">
      <div className="flex items-center gap-4 text-xs font-mono">
        <span className="text-cyan font-bold tracking-widest">{index}</span>
        <div className="h-[1px] flex-grow bg-gradient-to-r from-line via-line-hover to-transparent" />
        <span className="text-content-faint tracking-wider uppercase font-semibold text-[10px]">
          SYSTEM NODE
        </span>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4">
        <h2 className="font-heading text-content-primary tracking-tight font-extrabold uppercase">
          {title}
        </h2>
        {subtitle && (
          <p className="text-sm text-content-secondary max-w-md font-sans leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
};
