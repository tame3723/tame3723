import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Github, Linkedin, ArrowUpRight, Menu, X } from 'lucide-react';
import { contactInfo } from '../data/skills';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();

  const isHome = pathname === '/' || pathname === '';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'PROJECTS', id: 'projects' },
    { label: 'EXPERIENCE', id: 'experience' },
    { label: 'EVIDENCE', id: 'evidence' },
    { label: 'SKILLS', id: 'skills' },
    { label: 'ABOUT', id: 'about' },
    { label: 'CONTACT', id: 'contact' },
  ];

  const handleNavClick = (id: string, e: React.MouseEvent) => {
    if (isHome) {
      e.preventDefault();
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
      setMobileMenuOpen(false);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 py-3.5 ${
        scrolled
          ? 'bg-surface-deep/90 backdrop-blur-xl border-b border-line shadow-xl'
          : 'bg-surface-deep/40 backdrop-blur-md border-b border-line/40'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Monogram, Name & Status Pill */}
        <div className="flex items-center gap-3">
          <a
            href="#/"
            onClick={(e) => {
              if (isHome) {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            className="flex items-center gap-2 group cursor-pointer"
          >
            <div className="w-8 h-8 rounded-lg bg-surface border border-cyan/30 flex items-center justify-center font-mono font-bold text-xs text-content-primary group-hover:border-cyan group-hover:text-cyan transition-colors">
              TS
            </div>
            <div className="hidden sm:flex flex-col">
              <span className="font-sans font-bold text-sm text-content-primary group-hover:text-cyan transition-colors tracking-tight">
                Tanishk Sharma
              </span>
              <span className="font-mono text-[10px] text-content-muted leading-none">
                Data Science · Systems
              </span>
            </div>
          </a>

          <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-mono text-[10px] font-semibold ml-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>OPEN TO 2026 ROLES</span>
          </div>
        </div>

        {/* Desktop Links */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-7">
          {navLinks.map((item) => (
            <a
              key={item.label}
              href={`#${item.id}`}
              onClick={(e) => handleNavClick(item.id, e)}
              className="text-xs font-mono tracking-wider text-content-secondary hover:text-cyan transition-colors cursor-pointer"
            >
              {item.label}
            </a>
          ))}

          <a
            href={contactInfo.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-mono font-bold text-cyan hover:text-cyan-hover transition-colors pl-3 border-l border-line"
          >
            <span>RESUME</span>
            <ArrowUpRight size={12} />
          </a>

          <div className="flex items-center gap-3 pl-3 border-l border-line text-content-secondary">
            <a
              href={contactInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-content-primary transition-colors"
              aria-label="GitHub Profile"
            >
              <Github size={15} />
            </a>
            <a
              href={contactInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-content-primary transition-colors"
              aria-label="LinkedIn Profile"
            >
              <Linkedin size={15} />
            </a>
          </div>
        </nav>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-content-secondary hover:text-content-primary p-1.5 rounded-lg border border-line bg-surface cursor-pointer"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-surface-deep/98 backdrop-blur-2xl border-b border-line px-6 py-5 space-y-3 font-mono text-xs shadow-2xl animate-in fade-in duration-200">
          {navLinks.map((item) => (
            <a
              key={item.label}
              href={`#${item.id}`}
              onClick={(e) => handleNavClick(item.id, e)}
              className="block text-content-secondary hover:text-cyan py-2 transition-colors cursor-pointer border-b border-line/40"
            >
              {item.label}
            </a>
          ))}

          <div className="pt-3 flex items-center justify-between">
            <a
              href={contactInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-cyan font-bold text-sm"
            >
              <span>RESUME PDF</span>
              <ArrowUpRight size={14} />
            </a>

            <div className="flex items-center gap-4 text-content-secondary">
              <a href={contactInfo.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <Github size={18} />
              </a>
              <a href={contactInfo.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <Linkedin size={18} />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
