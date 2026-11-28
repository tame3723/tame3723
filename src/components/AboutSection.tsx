import React from 'react';
import { ProfilePhotoCard } from './ProfilePhotoCard';

export const AboutSection: React.FC = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
      {/* Left Column: Narrative & Status */}
      <div className="lg:col-span-7 space-y-7 text-content-secondary font-sans leading-relaxed text-sm sm:text-base">
        <p className="text-content-primary font-medium text-base sm:text-lg leading-relaxed">
          I'm a Computer Science student focused on Data Science, with a strong interest in building software that turns complex data into useful, predictable systems.
        </p>

        <p className="text-content-secondary">
          My work emphasizes depth over collection: architecting dual-engine intelligence platforms like <strong>VIVEKA</strong> (an offline-ready PWA & Himalayan dialect speech engine backed by Supabase Cloud PostgreSQL, commended at the UPES AI4SDG Conference), modeling mission-critical database schemas and RTDAS telemetry during my technical internship at <strong>Uttarakhand Power Corporation Limited (UPCL)</strong>, constructing large-scale NLP pipelines analyzing 1.34M+ records in <strong>TechSphere Analytics</strong>, and developing discrete heuristic visualizers.
        </p>

        <p className="text-content-secondary">
          I combine a rigorous foundation in algorithms and relational database architecture with practical full-stack deployment skills across React 18, TypeScript, FastAPI, and Cloud PostgreSQL. Alongside computing, I pursue a minor in Aerospace Engineering, exploring computational modeling and RC aircraft systems.
        </p>

        <div className="pt-2 text-xs font-mono text-content-muted space-y-1">
          <div>LOCATION — Dehradun, Uttarakhand, India</div>
          <div>EDUCATION — UPES Dehradun · B.Tech CSE (Data Science)</div>
          <div>EXPECTED GRADUATION — 2028 · 5th Semester</div>
          <div>INTERESTS — Data Systems, Algorithms, Aviation & RC Aircraft</div>
        </div>

        {/* Living "CURRENTLY" Status Panel */}
        <div className="bg-surface/90 border border-line p-6 rounded-xl font-mono text-xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-line">
            <div className="flex items-center gap-2 text-cyan font-bold uppercase tracking-widest text-[11px]">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan animate-pulse" />
              <span>CURRENT TRAJECTORY</span>
            </div>
            <span className="text-[10px] text-content-faint">LIVE STATUS</span>
          </div>

          <div className="space-y-3 text-content-secondary">
            <div className="flex items-start gap-2.5">
              <span className="text-cyan font-bold">→</span>
              <span>Architected & deployed VIVEKA decision platform (Vercel + Supabase)</span>
            </div>
            <div className="flex items-start gap-2.5">
              <span className="text-cyan font-bold">→</span>
              <span>Advanced SQL query optimization, cloud database architecture & relational schemas</span>
            </div>
            <div className="flex items-start gap-2.5">
              <span className="text-cyan font-bold">→</span>
              <span>Continuous ML pipeline benchmarks & low-latency API inference</span>
            </div>
            <div className="flex items-start gap-2.5">
              <span className="text-cyan font-bold">→</span>
              <span>Available for 2026–2027 software engineering & data internships</span>
            </div>
            <div className="flex items-start gap-2.5">
              <span className="text-cyan font-bold">→</span>
              <span>Focusing on building deeper rather than wider</span>
            </div>
          </div>

          <div className="pt-3 border-t border-line text-[10px] text-content-muted flex items-center justify-between">
            <span>STATUS: OPEN FOR TECHNICAL ROLES</span>
            <span className="text-cyan font-semibold">2026–2028</span>
          </div>
        </div>
      </div>

      {/* Right Column: High-Tech Profile Photo Card / Monogram */}
      <div className="lg:col-span-5 flex justify-center sticky top-28">
        <ProfilePhotoCard />
      </div>
    </div>
  );
};
