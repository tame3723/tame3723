import React from 'react';

interface SectionHeadingProps {
  index: string;
  title: string;
  subtitle?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  index,
  title,
  subtitle,
}) => {
  return (
    <div className="mb-12">
      <div className="flex items-center gap-4 text-xs font-mono tracking-widest text-zinc-400 uppercase mb-3">
        <span className="text-emerald-400 font-bold">{index}</span>
        <span>—</span>
        <span className="text-zinc-200 font-bold">{title}</span>
        <div className="flex-grow h-px bg-zinc-800" />
      </div>

      {subtitle && (
        <p className="text-sm text-zinc-400 max-w-2xl font-sans mt-2">
          {subtitle}
        </p>
      )}
    </div>
  );
};
