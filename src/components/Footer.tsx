import React from 'react';
import { contactInfo } from '../data/skills';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-line py-8 font-mono text-xs text-content-muted">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="font-bold text-content-primary">TANISHK SHARMA</span>
          <span>·</span>
          <span>DATA SCIENCE · SOFTWARE · SYSTEMS</span>
        </div>

        <div className="flex items-center gap-4 text-content-secondary">
          <a
            href={contactInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-content-primary transition-colors"
          >
            GITHUB
          </a>
          <a
            href={contactInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-content-primary transition-colors"
          >
            LINKEDIN
          </a>
          <a
            href={`mailto:${contactInfo.email}`}
            className="hover:text-content-primary transition-colors"
          >
            EMAIL
          </a>
          <a
            href={contactInfo.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-cyan hover:underline"
          >
            RESUME ↗
          </a>
        </div>

        <div className="text-content-faint text-[11px]">
          © 2026 TANISHK SHARMA
        </div>
      </div>
    </footer>
  );
};
