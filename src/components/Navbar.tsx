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
      const fullPortfolioEl = document.getElementById('full-portfolio');
      if (fullPortfolioEl) {
        const rect = fullPortfolioEl.getBoundingClientRect();
        setScrolled(rect.top <= 120);
      } else {
        setScrolled(window.scrollY > 80);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const showNavbar = !isHome || scrolled;

  const navLinks = [
    { label: 'WORK', href: '#/#work' },
    { label: 'EXPERIENCE', href: '#/#experience' },
    { label: 'ABOUT', href: '#/#about' },
    { label: 'SKILLS', href: '#/#skills' },
    { label: 'EDUCATION', href: '#/#education' },
    { label: 'CONTACT', href: '#/#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        showNavbar
          ? 'bg-surface-deep/90 backdrop-blur-md border-b border-line py-3.5 opacity-100 translate-y-0'
          : 'opacity-0 pointer-events-none -translate-y-4 py-3.5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Monogram & Recruiter Status Pill */}
        <div className="flex items-center gap-3">
          <a
            href="#/#top"
            className="font-mono font-bold text-sm tracking-wider text-content-primary hover:text-cyan transition-colors flex items-center gap-1.5"
          >
            <span>TS</span>
            <span className="text-content-faint">/</span>
          </a>

          <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-mono text-[10px] font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>OPEN TO WORK · 2026</span>
          </div>
        </div>

        {/* Desktop Links */}
        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-xs font-mono tracking-wider text-content-secondary hover:text-content-primary transition-colors"
            >
              {item.label}
            </a>
          ))}

          <a
            href={contactInfo.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-mono text-content-primary hover:text-cyan transition-colors pl-3 border-l border-line"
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
          className="md:hidden text-content-secondary hover:text-content-primary p-1"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-surface-deep/95 backdrop-blur-lg border-b border-line px-6 py-5 space-y-3 font-mono text-xs">
          {navLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block text-content-secondary hover:text-content-primary py-1.5 transition-colors"
            >
              {item.label}
            </a>
          ))}

          <div className="pt-3 border-t border-line flex items-center justify-between">
            <a
              href={contactInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-cyan font-bold"
            >
              <span>RESUME PDF</span>
              <ArrowUpRight size={12} />
            </a>

            <div className="flex items-center gap-4 text-content-secondary">
              <a href={contactInfo.github} target="_blank" rel="noopener noreferrer">
                <Github size={16} />
              </a>
              <a href={contactInfo.linkedin} target="_blank" rel="noopener noreferrer">
                <Linkedin size={16} />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
