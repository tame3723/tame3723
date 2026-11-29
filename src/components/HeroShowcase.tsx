import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, ExternalLink } from 'lucide-react';
import { contactInfo } from '../data/skills';

export const HeroShowcase: React.FC = () => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="about"
      className="dark-grid-band relative overflow-hidden scroll-mt-20 pt-14 pb-20 sm:pt-20 sm:pb-24"
    >
      <div className="max-w-[1180px] mx-auto px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Eyebrow, Display Name, About Me & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-3 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-saffron">
              <span className="w-[22px] h-px bg-saffron" />
              <span>01 / About Me</span>
            </div>

            <div className="space-y-3">
              <h1 className="font-display text-[clamp(44px,6.8vw,78px)] font-bold tracking-[-0.06em] leading-[0.94] text-lighttext">
                TANISHK <br />
                <span className="text-saffron">SHARMA.</span>
              </h1>
              <p className="font-display text-sm sm:text-base font-medium text-lighttext-muted tracking-tight">
                B.Tech Computer Science (Data Science) · Aerospace Engineering Minor · UPES Dehradun
              </p>
            </div>

            <div className="space-y-3.5 text-sm sm:text-[15px] text-lighttext-muted leading-[1.75] max-w-2xl">
              <p>
                I&apos;m a Computer Science student at UPES Dehradun focused on Data Science, machine learning, and backend engineering. I enjoy working with messy, real-world datasets and turning them into structured software and analytical tools that people can actually use.
              </p>
              <p>
                My work spans industrial backend development at{' '}
                <strong className="text-lighttext font-medium">
                  Uttarakhand Power Corporation Limited (UPCL)
                </strong>
                , large-scale NLP analysis across 1.3M+ job postings in{' '}
                <strong className="text-lighttext font-medium">TechSphere Analytics</strong>,
                distributed Java socket networking in{' '}
                <strong className="text-lighttext font-medium">NexusChat</strong>, and community decision-intelligence work on{' '}
                <strong className="text-lighttext font-medium">VIVEKA</strong>, presented at IGNCA, New Delhi.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={() => scrollTo('projects')}
                className="inline-flex items-center gap-2 px-6 h-[46px] rounded-[3px] bg-saffron hover:bg-transparent hover:text-saffron border border-saffron text-obsidian text-xs font-semibold tracking-wide transition-all hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Explore Projects</span>
                <ArrowDown size={14} />
              </button>

              <a
                href="https://viveka-khaki.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 h-[46px] rounded-[3px] border border-lighttext/20 hover:border-saffron text-lighttext hover:text-saffron text-xs font-semibold tracking-wide transition-all hover:-translate-y-0.5"
              >
                <span>Live VIVEKA</span>
                <ExternalLink size={13} />
              </a>

              <a
                href={contactInfo.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3 h-[46px] text-xs font-semibold text-lighttext-muted hover:text-saffron transition-colors"
              >
                <span>Resume</span>
                <ArrowUpRight size={14} />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Subtle Rings + Crisp Presentation Photograph */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative"
          >
            {/* Subtle concentric decorative ring behind image */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 rounded-full border border-saffron/10 -z-10"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-12 rounded-full border border-lighttext/5 -z-10 hidden sm:block"
            />

            <div className="dark-glass-tile rounded-[6px] p-2">
              <div className="relative rounded-[4px] overflow-hidden bg-obsidian-raised aspect-[4/3]">
                <img
                  src="./assets/images/tanishk_conference_presentation.webp"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src =
                      './assets/images/tanishk_conference_presentation.jpg';
                  }}
                  alt="Tanishk Sharma presenting VIVEKA at IGNCA, New Delhi"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                  <div className="px-3 py-1.5 rounded-[3px] bg-obsidian/90 backdrop-blur-md border border-lighttext/15 text-[11px] font-medium text-lighttext border-l-2 border-l-saffron">
                    Presenting VIVEKA · IGNCA, New Delhi
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Clean Minimal Bottom Strip (mirroring reference architecture without bloat) */}
        <div className="mt-14 pt-6 border-t border-lighttext/10 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-lighttext-muted">
          <div className="flex items-center gap-2.5">
            <span className="font-mono text-[10px] text-saffron font-semibold">01</span>
            <span>Dehradun, Uttarakhand, India</span>
          </div>
          <div className="flex items-center gap-2.5">
            <span className="font-mono text-[10px] text-saffron font-semibold">02</span>
            <span>Data Science · Machine Learning · Java &amp; Python</span>
          </div>
          <div className="flex items-center gap-2.5 sm:justify-end">
            <span className="font-mono text-[10px] text-saffron font-semibold">03</span>
            <span>UPCL Industrial Intern · AI4SDG Commended</span>
          </div>
        </div>
      </div>
    </section>
  );
};
