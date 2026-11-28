import React, { useState } from 'react';
import { ArrowDown, ExternalLink, Github, Linkedin, Mail, Check, Copy, Sparkles, ShieldCheck, MapPin, Award } from 'lucide-react';
import { contactInfo } from '../data/skills';

export const ModernHero: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(contactInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden border-b border-line/60">
      {/* Ambient background glow accents */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-cyan/10 blur-[130px] rounded-full pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-10 w-[300px] h-[300px] bg-emerald-500/5 blur-[100px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-6xl mx-auto px-6 space-y-14">
        {/* Top Badges & Status Line */}
        <div className="space-y-6 max-w-4xl">
          <div className="inline-flex flex-wrap items-center gap-2.5">
            <span className="px-3 py-1 rounded-full bg-cyan/10 border border-cyan/30 text-cyan font-mono text-xs font-semibold tracking-wider flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-cyan animate-pulse" />
              <span>B.TECH CSE (DATA SCIENCE) · 2026</span>
            </span>

            <span className="px-3 py-1 rounded-full bg-surface border border-line text-content-secondary font-mono text-xs flex items-center gap-1.5">
              <MapPin size={12} className="text-cyan" />
              <span>UPES Dehradun</span>
            </span>

            <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-mono text-xs font-semibold flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span>CGPA: 8.72 / 10.0 (Top 10%)</span>
            </span>

            <span className="px-3 py-1 rounded-full bg-surface border border-line text-content-muted font-mono text-xs hidden sm:inline-flex items-center gap-1">
              <Sparkles size={11} className="text-cyan" />
              <span>Aerospace Minor</span>
            </span>
          </div>

          {/* Main Title / Value Proposition */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold text-content-primary tracking-tight leading-[1.08] font-sans">
            Engineering reliable <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan via-teal-300 to-emerald-400">
              data systems
            </span> & applied ML.
          </h1>

          {/* Bio Narrative */}
          <p className="text-lg sm:text-xl text-content-secondary leading-relaxed font-sans max-w-3xl">
            Hi, I'm <strong className="text-content-primary font-semibold">Tanishk Sharma</strong>. I build evidence-grounded machine learning platforms, high-throughput NLP pipelines, and resilient full-stack systems. Former technical intern at <strong>Uttarakhand Power Corporation Limited (UPCL)</strong> and author of the AI4SDG-commended <strong>VIVEKA</strong> intelligence platform.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              onClick={() => scrollTo('projects')}
              className="px-6 py-3.5 rounded-lg bg-cyan hover:bg-cyan-hover text-surface-deep font-bold font-mono text-xs tracking-wider uppercase transition-all duration-200 shadow-lg shadow-cyan/20 flex items-center gap-2 cursor-pointer hover:scale-[1.02]"
            >
              <span>Explore 4 Verified Systems</span>
              <ArrowDown size={14} />
            </button>

            <a
              href="https://viveka-khaki.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-lg bg-surface border border-cyan/40 hover:border-cyan text-content-primary font-mono text-xs font-semibold tracking-wider transition-all duration-200 flex items-center gap-2 hover:bg-surface-elevated"
            >
              <span>Live Flagship VIVEKA</span>
              <ExternalLink size={13} className="text-cyan" />
            </a>

            <a
              href={contactInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3.5 rounded-lg bg-surface border border-line hover:border-line-hover text-content-secondary hover:text-content-primary font-mono text-xs font-semibold tracking-wider transition-all duration-200 flex items-center gap-2"
            >
              <span>[ Resume PDF ]</span>
              <ExternalLink size={13} />
            </a>

            <button
              onClick={handleCopyEmail}
              className="p-3.5 rounded-lg bg-surface border border-line hover:border-line-hover text-content-muted hover:text-cyan transition-colors"
              title="Copy Email Address"
              aria-label="Copy Email"
            >
              {copied ? <Check size={16} className="text-emerald-400" /> : <Copy size={16} />}
            </button>

            <div className="flex items-center gap-2 pl-2 border-l border-line">
              <a
                href={contactInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 rounded-lg bg-surface border border-line hover:border-cyan/40 text-content-muted hover:text-content-primary transition-colors"
                title="GitHub"
                aria-label="GitHub Profile"
              >
                <Github size={16} />
              </a>
              <a
                href={contactInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 rounded-lg bg-surface border border-line hover:border-cyan/40 text-content-muted hover:text-cyan transition-colors"
                title="LinkedIn"
                aria-label="LinkedIn Profile"
              >
                <Linkedin size={16} />
              </a>
              <a
                href={`mailto:${contactInfo.email}`}
                className="p-3.5 rounded-lg bg-surface border border-line hover:border-cyan/40 text-content-muted hover:text-cyan transition-colors"
                title="Send Direct Email"
                aria-label="Email Direct"
              >
                <Mail size={16} />
              </a>
            </div>
          </div>
        </div>

        {/* ─── BENTO HERO SPOTLIGHT GRID ─── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* LEFT CARD: AUTHENTIC PROFILE & IDENTITY (Real Conference Photo) */}
          <div className="lg:col-span-5 bg-surface/90 border border-line rounded-2xl p-6 sm:p-7 backdrop-blur-md flex flex-col justify-between space-y-6 relative overflow-hidden group hover:border-cyan/40 transition-colors shadow-xl">
            {/* Corner telemetry label */}
            <div className="flex items-center justify-between font-mono text-[11px] text-content-muted border-b border-line pb-3">
              <span className="flex items-center gap-2 text-cyan font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan animate-pulse" />
                <span>VERIFIED IDENTITY</span>
              </span>
              <span>TS-590016061</span>
            </div>

            {/* Profile Photo Display with Real Presentation Photo */}
            <div className="relative rounded-xl overflow-hidden border border-line aspect-[4/3] bg-neutral-950 flex items-center justify-center">
              <img
                src="./assets/images/tanishk_speaking_hi.webp"
                alt="Tanishk Sharma presenting VIVEKA live at conference"
                className="w-full h-full object-cover object-[center_20%] group-hover:scale-105 transition-transform duration-500 ease-out"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = './assets/images/tanishk_speaking_hi.jpg';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent pointer-events-none" />

              {/* Photo live caption */}
              <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between font-mono text-[10px] text-white/90 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded border border-white/10">
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span>Presenting VIVEKA at National Conference</span>
                </span>
                <span className="text-cyan">LIVE 2024</span>
              </div>
            </div>

            {/* Verification & Affiliation Details */}
            <div className="space-y-3 font-mono text-xs">
              <div className="flex items-center justify-between text-content-secondary">
                <span className="text-content-muted">Affiliation:</span>
                <span className="text-content-primary font-semibold font-sans">UPES Dehradun</span>
              </div>
              <div className="flex items-center justify-between text-content-secondary">
                <span className="text-content-muted">Department:</span>
                <span>Computer Science (Data Science)</span>
              </div>
              <div className="flex items-center justify-between text-content-secondary">
                <span className="text-content-muted">Secondary:</span>
                <span className="text-cyan font-medium">Minor in Aerospace Engineering</span>
              </div>
              <div className="flex items-center justify-between text-content-secondary pt-2 border-t border-line text-[11px]">
                <span className="text-emerald-400 font-semibold flex items-center gap-1">
                  <ShieldCheck size={13} />
                  <span>UPCL Government Utility</span>
                </span>
                <span className="text-cyan flex items-center gap-1">
                  <Award size={13} />
                  <span>AI4SDG Commended</span>
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT CARD: FLAGSHIP SYSTEM SPOTLIGHT (VIVEKA) */}
          <div className="lg:col-span-7 bg-surface/90 border border-line rounded-2xl p-6 sm:p-7 backdrop-blur-md flex flex-col justify-between space-y-6 relative overflow-hidden group hover:border-cyan/40 transition-colors shadow-xl">
            {/* Top Bar with Live Tag */}
            <div className="flex items-center justify-between font-mono text-[11px] pb-3 border-b border-line">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 font-bold flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>FLAGSHIP PLATFORM</span>
                </span>
                <span className="text-content-faint">/</span>
                <span className="text-content-muted">VERCEL DEPLOYED</span>
              </div>
              <a
                href="https://viveka-khaki.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyan hover:underline flex items-center gap-1 font-semibold"
              >
                <span>viveka-khaki.vercel.app</span>
                <ExternalLink size={11} />
              </a>
            </div>

            {/* Core Description */}
            <div className="space-y-3">
              <div className="text-xs font-mono text-cyan uppercase tracking-wider font-semibold">
                Dual-System Agro-Ecological Intelligence
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-content-primary tracking-tight font-sans">
                VIVEKA · Himalayan Decision Intelligence
              </h2>
              <p className="text-sm text-content-secondary leading-relaxed font-sans">
                Engineered for the Central Himalayas to counter mountain water depletion and agro-ecological failure. Combines a 1-tap offline <strong>Kisan PWA</strong> with a vernacular Pahari speech engine (Garhwali/Kumaoni) and an evidence-grounded <strong>Shodh Research Monograph Portal</strong> backed by Supabase Cloud PostgreSQL.
              </p>
            </div>

            {/* Dual System Architecture Diagram Preview */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs">
              <div className="p-3.5 rounded-xl bg-surface-deep border border-line space-y-1.5">
                <div className="text-cyan font-bold flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan" />
                  <span>ENGINE A · KISAN PWA</span>
                </div>
                <div className="text-[11px] text-content-secondary">
                  Vernacular Web Speech engine, phonetic dialect adapter, offline Service Worker, 72h precipitation alerts.
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-surface-deep border border-line space-y-1.5">
                <div className="text-emerald-400 font-bold flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span>ENGINE B · SHODH PORTAL</span>
                </div>
                <div className="text-[11px] text-content-secondary">
                  4-quadrant epistemic sorting, 58 peer-reviewed records, Supabase Cloud PostgreSQL, multi-LLM failover.
                </div>
              </div>
            </div>

            {/* Action Row */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-line font-mono text-xs">
              <div className="flex items-center gap-2">
                <span className="text-content-muted">Stack:</span>
                <span className="text-content-secondary">React 18 · TypeScript · FastAPI · Supabase · Recharts</span>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => scrollTo('projects')}
                  className="text-cyan hover:underline cursor-pointer flex items-center gap-1 font-semibold"
                >
                  <span>Case Study & Visualizer</span>
                  <ArrowDown size={12} />
                </button>

                <a
                  href="https://viveka-khaki.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-1.5 rounded bg-cyan hover:bg-cyan-hover text-surface-deep font-bold transition-colors flex items-center gap-1"
                >
                  <span>Launch Live</span>
                  <ExternalLink size={12} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* ─── QUICK METRIC TICKER (GROUNDED IN REAL CV DATA) ─── */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 pt-2">
          <div className="p-4 rounded-xl bg-surface/70 border border-line space-y-1">
            <div className="text-2xl sm:text-3xl font-extrabold text-content-primary font-mono tracking-tight text-cyan">
              8.72
            </div>
            <div className="text-xs font-mono text-content-muted">
              Cumulative CGPA (UPES Top 10%)
            </div>
          </div>

          <div className="p-4 rounded-xl bg-surface/70 border border-line space-y-1">
            <div className="text-2xl sm:text-3xl font-extrabold text-content-primary font-mono tracking-tight text-emerald-400">
              4
            </div>
            <div className="text-xs font-mono text-content-muted">
              Verified Evidence Systems
            </div>
          </div>

          <div className="p-4 rounded-xl bg-surface/70 border border-line space-y-1">
            <div className="text-2xl sm:text-3xl font-extrabold text-content-primary font-mono tracking-tight text-content-primary">
              1.34M
            </div>
            <div className="text-xs font-mono text-content-muted">
              Postings Parsed in NLP Engine
            </div>
          </div>

          <div className="p-4 rounded-xl bg-surface/70 border border-line space-y-1">
            <div className="text-2xl sm:text-3xl font-extrabold text-content-primary font-mono tracking-tight text-cyan">
              2
            </div>
            <div className="text-xs font-mono text-content-muted">
              Internships (UPCL & BUDS NGO)
            </div>
          </div>

          <div className="p-4 rounded-xl bg-surface/70 border border-line space-y-1 col-span-2 sm:col-span-1">
            <div className="text-2xl sm:text-3xl font-extrabold text-content-primary font-mono tracking-tight text-emerald-400">
              AI4SDG
            </div>
            <div className="text-xs font-mono text-content-muted">
              National Commendation (IGNCA)
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
