import React from 'react';
import { ArrowRight } from 'lucide-react';
import { contactInfo } from '../data/skills';

export const Hero: React.FC = () => {
  const scrollToWork = (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById('work');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div id="top" className="h-screen w-full bg-black p-3 md:p-4 font-inter select-none">
      {/* Inner Liquid-Glass Container */}
      <div className="w-full h-full rounded-2xl flex flex-col overflow-hidden relative bg-black border border-white/10 shadow-2xl">
        {/* Background Visual: Tanishk in Aerospace & ML Lab */}
        <img
          src="./assets/images/tanishk_hero_graded.webp"
          alt="Tanishk Sharma in Aerospace & ML Laboratory"
          onError={(e) => {
            (e.target as HTMLImageElement).src = './assets/images/tanishk_hero_graded.jpg';
          }}
          className="absolute inset-0 w-full h-full object-cover anim-fade pointer-events-none"
          style={{ animationDelay: '0.2s' }}
        />

        {/* Ambient Dark Overlay to Guarantee Text Legibility */}
        <div className="absolute inset-0 bg-black/45 pointer-events-none" />

        {/* Navbar */}
        <nav className="relative z-10 flex items-center justify-between px-6 md:px-10 pt-6 md:pt-8">
          {/* Logo block */}
          <div
            className="anim-stagger flex flex-col items-start cursor-pointer"
            style={{ animationDelay: '0.1s' }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            {/* Custom SVG logo: 256x256 viewBox, stylized Data-node motif */}
            <div className="w-14 h-14 md:w-16 md:h-16 flex items-center justify-center">
              <svg
                viewBox="0 0 256 256"
                fill="white"
                className="w-full h-full drop-shadow-[0_2px_8px_rgba(255,255,255,0.25)]"
                aria-label="Tanishk Sharma Data Science Logo"
              >
                <path d="M48 32 H136 C192 32 224 64 224 128 C224 192 192 224 136 224 H48 Z M80 64 V192 H134 C172 192 192 168 192 128 C192 88 172 64 134 64 Z" />
                <circle cx="134" cy="128" r="16" />
                <circle cx="80" cy="88" r="8" />
                <circle cx="80" cy="168" r="8" />
                <line x1="88" y1="88" x2="120" y2="120" stroke="white" strokeWidth="6" />
                <line x1="88" y1="168" x2="120" y2="136" stroke="white" strokeWidth="6" />
              </svg>
            </div>
            <span className="text-white text-[10px] md:text-xs tracking-[0.4em] mt-1 font-light">
              D A T A · S C I
            </span>
          </div>

          {/* Nav buttons */}
          <div
            className="anim-stagger flex items-center gap-3"
            style={{ animationDelay: '0.2s' }}
          >
            <a
              href="#work"
              onClick={scrollToWork}
              className="hidden md:block px-5 py-2.5 text-white text-sm hover:bg-white/10 btn-cut-border transition-colors cursor-pointer"
            >
              <span>Projects</span>
            </a>
            <a
              href={contactInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:block px-5 py-2.5 bg-white text-black text-sm hover:bg-white/90 btn-cut transition-colors cursor-pointer font-medium"
            >
              Resume
            </a>
          </div>
        </nav>

        {/* Main Content */}
        <div className="relative z-10 flex-1 flex flex-col justify-between px-6 md:px-10 pb-8 md:pb-10">
          {/* Top Section */}
          <div className="flex-1 flex items-center relative">
            {/* Left Column (hidden below lg) */}
            <div
              className="anim-stagger hidden lg:flex flex-col gap-6 absolute left-0 top-[18%]"
              style={{ animationDelay: '0.4s' }}
            >
              <p
                className="text-white/80 text-base leading-relaxed max-w-[220px]"
                dangerouslySetInnerHTML={{
                  __html: 'Turning data<br>into decisions,<br>one model at a time',
                }}
              />

              {/* Decorative Group */}
              <div className="flex flex-col gap-2 mt-4">
                <div className="flex items-center gap-1">
                  <div className="w-4 h-4 rounded-full border border-white/40" />
                  <div className="w-4 h-4 rounded-full border border-white/40" />
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <span
                    className="text-white/70 text-xs"
                    dangerouslySetInnerHTML={{ __html: 'Machine<br>Learning' }}
                  />
                  <span className="text-white/50 text-xs">01</span>
                </div>
              </div>
            </div>

            {/* Center Heading */}
            <div
              className="anim-stagger w-full text-center"
              style={{ animationDelay: '0.5s' }}
            >
              <h1
                className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-normal leading-[1.1] tracking-[-0.04em]"
                style={{ textShadow: '0 2px 12px rgba(0,0,0,0.25)' }}
              >
                Building With Data
                <br />
                Solving With Code
                <br />
                B.Tech CSE · Data Science
              </h1>
            </div>
          </div>

          {/* Bottom Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center mt-8">
            {/* Col 1 */}
            <div
              className="anim-stagger flex items-center justify-center md:justify-end"
              style={{ animationDelay: '0.7s' }}
            >
              <p className="text-white text-sm leading-relaxed max-w-[260px] text-center md:text-left md:ml-auto">
                I transform raw data into meaningful insights using Python, SQL, and modern ML frameworks.
              </p>
            </div>

            {/* Col 2 */}
            <div
              className="anim-stagger flex flex-col items-center gap-8 md:gap-24"
              style={{ animationDelay: '0.85s' }}
            >
              <span className="text-white text-2xl md:text-3xl font-medium">
                Let's Analyze
              </span>
              <button
                onClick={scrollToWork}
                className="w-full max-w-[280px] py-3.5 bg-white flex items-center justify-center gap-2 text-black hover:bg-white/90 transition-colors group btn-cut cursor-pointer shadow-lg"
              >
                <span className="text-sm font-medium">View Portfolio</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Col 3 */}
            <div
              className="anim-stagger flex items-center justify-center md:justify-end gap-3"
              style={{ animationDelay: '1s' }}
            >
              {/* GitHub */}
              <a
                href={contactInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="w-10 h-10 bg-white flex items-center justify-center text-black hover:bg-white/90 transition-colors btn-cut-sm cursor-pointer shadow-md"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4 fill-current"
                  aria-hidden="true"
                >
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
              </a>

              {/* LinkedIn */}
              <a
                href={contactInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="w-10 h-10 bg-white flex items-center justify-center text-black hover:bg-white/90 transition-colors btn-cut-sm cursor-pointer shadow-md"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4 fill-current"
                  aria-hidden="true"
                >
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>

              {/* Kaggle */}
              <a
                href="https://www.kaggle.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Kaggle Profile"
                className="w-10 h-10 bg-white flex items-center justify-center text-black hover:bg-white/90 transition-colors btn-cut-sm cursor-pointer shadow-md"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4 fill-current"
                  aria-hidden="true"
                >
                  <path d="M18.825 23.859c-.022.046-.06.088-.111.117-.052.029-.112.024-.157 0l-7.794-5.34-3.692 3.52c-.035.034-.082.044-.127.044h-4.69c-.079 0-.148-.046-.179-.117-.03-.071-.016-.153.037-.208l7.556-7.85-7.394-7.854c-.053-.056-.067-.138-.037-.209.031-.071.1-.117.179-.117h4.69c.045 0 .092.011.127.045l3.692 3.52 7.794-5.34c.045-.024.105-.029.157 0 .051.029.089.071.111.117.022.047.019.102-.007.147l-6.326 7.685 6.326 7.685c.026.045.029.1.007.147z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
