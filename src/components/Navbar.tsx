import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Menu, X } from 'lucide-react';
import { contactInfo } from '../data/skills';

const NAV_ITEMS = [
  { label: 'About', id: 'about' },
  { label: 'Projects', id: 'projects' },
  { label: 'Experience', id: 'experience' },
  { label: 'Skills', id: 'skills' },
  { label: 'Gallery', id: 'gallery' },
  { label: 'Education', id: 'education' },
  { label: 'Contact', id: 'contact' },
];

export const Navbar: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('about');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === '/' || pathname === '';

  useEffect(() => {
    if (!isHome) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) setActiveId(visible[0].target.id);
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: 0.05 }
    );

    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [isHome]);

  const handleNavClick = (id: string, e: React.MouseEvent) => {
    if (isHome) {
      e.preventDefault();
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
      setActiveId(id);
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-40 h-[72px] bg-obsidian/85 backdrop-blur-lg border-b border-lighttext/10">
      <div className="max-w-[1180px] mx-auto px-6 sm:px-10 h-full flex items-center justify-between gap-4">
        <div className="flex items-center">
          {!isHome ? (
            <a
              href="#/#projects"
              className="inline-flex items-center gap-2 text-xs font-medium text-lighttext-muted hover:text-saffron transition-colors"
            >
              <ArrowLeft size={14} />
              <span>Back to Portfolio</span>
            </a>
          ) : (
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="font-display font-bold text-[24px] tracking-[-0.08em] text-lighttext hover:text-saffron transition-colors"
            >
              TS<span className="text-saffron">.</span>
            </a>
          )}
        </div>

        {isHome && (
          <nav
            className="hidden lg:flex items-center gap-[clamp(20px,2.8vw,34px)]"
            aria-label="Primary navigation"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(item.id, e)}
                  className={`relative py-1 text-[12px] font-medium tracking-wide transition-colors ${
                    isActive
                      ? 'text-saffron'
                      : 'text-lighttext-muted hover:text-lighttext'
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`absolute left-0 right-0 -bottom-0.5 h-px bg-saffron origin-left transition-transform duration-200 ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>
        )}

        <div className="flex items-center gap-3">
          <a
            href={contactInfo.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[3px] bg-saffron hover:bg-transparent hover:text-saffron border border-saffron text-obsidian text-xs font-semibold tracking-wide transition-all"
          >
            <span>Resume</span>
            <ArrowUpRight size={13} />
          </a>

          {isHome && (
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="lg:hidden p-2 rounded-[3px] border border-lighttext/15 text-lighttext-muted hover:text-lighttext cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X size={17} /> : <Menu size={17} />}
            </button>
          )}
        </div>
      </div>

      {isHome && mobileMenuOpen && (
        <nav className="lg:hidden border-t border-lighttext/10 bg-obsidian-raised px-6 py-4 space-y-1 shadow-xl">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleNavClick(item.id, e)}
              className="block py-2.5 text-sm font-medium text-lighttext-muted hover:text-saffron transition-colors border-b border-lighttext/10 last:border-b-0"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
};
