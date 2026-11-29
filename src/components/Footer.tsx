import React from 'react';
import { ArrowUp } from 'lucide-react';
import { contactInfo } from '../data/skills';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-obsidian-deep border-t border-lighttext/10 py-6 text-xs text-lighttext-faint font-mono">
      <div className="max-w-[1180px] mx-auto px-6 sm:px-10 flex flex-col sm:flex-row items-center justify-between gap-3">
        <span>© 2026 TANISHK SHARMA · DEHRADUN, INDIA</span>
        <div className="flex items-center gap-5 text-lighttext-muted">
          <a
            href={contactInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-lighttext transition-colors"
          >
            GitHub
          </a>
          <a
            href={contactInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-lighttext transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={contactInfo.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-saffron hover:underline"
          >
            Resume ↗
          </a>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-1 hover:text-saffron transition-colors cursor-pointer uppercase text-[11px]"
          >
            <span>Top</span>
            <ArrowUp size={11} />
          </button>
        </div>
      </div>
    </footer>
  );
};
