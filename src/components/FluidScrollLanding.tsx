import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { contactInfo } from '../data/skills';

// 11 Curated Project Gallery Items mapped to production assets & live links
interface GalleryItem {
  id: string;
  title: string;
  category: string;
  tags: string;
  imageUrl: string;
  projectLink?: string;
  externalLink?: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'viveka',
    title: 'VIVEKA · Himalayan Decision Intelligence',
    category: 'Dual-System Platform (PWA & Shodh Portal)',
    tags: 'React 18 · PWA · Speech Engine · Supabase · Multi-LLM · Offline Cache',
    imageUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1600&h=2400&q=85',
    projectLink: '#/project/viveka',
    externalLink: 'https://viveka-khaki.vercel.app',
  },
  {
    id: 'edupredict-ai',
    title: 'EduPredict AI · Academic Forecaster',
    category: 'Predictive ML Platform',
    tags: 'Python · XGBoost · CatBoost · LightGBM · FastAPI',
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1600&h=2400&q=85',
    projectLink: '#/project/edupredict-ai',
  },
  {
    id: 'algo-analyzer',
    title: 'Algorithm Performance Suite',
    category: 'Computational Profiling & Big-O Benchmarks',
    tags: 'JavaScript · Data Structures · Big-O · Empirical Metrics',
    imageUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1600&h=2400&q=85',
    projectLink: '#/project/algorithm-performance-analyzer',
  },
  {
    id: 'uudms',
    title: 'UUDMS · State Power Utility Platform',
    category: 'Enterprise Infrastructure (UPCL)',
    tags: 'SQL · Database Architecture · RTDAS Telemetry · RBAC Security',
    imageUrl: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1600&h=2400&q=85',
    projectLink: '#/project/uudms',
  },
  {
    id: 'graph-coloring',
    title: 'Graph Coloring Laboratory',
    category: 'Discrete Heuristic & Register Allocation',
    tags: 'React · TypeScript · D3.js · Heuristics · Topology',
    imageUrl: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=1600&h=2400&q=85',
    projectLink: '#/project/graph-coloring-lab',
  },
  {
    id: 'techsphere-analytics',
    title: 'TechSphere Analytics · 1.34M Postings',
    category: 'Large-Scale NLP Intelligence',
    tags: 'Python · Pandas · NLP · Entity Extraction · Market Trends',
    imageUrl: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=1600&h=2400&q=85',
    projectLink: '#/project/techsphere-analytics',
  },
  {
    id: 'safe-drive-tech',
    title: 'Safe Drive Tech · Intelligent Safety',
    category: 'Embedded Telemetry & ML',
    tags: 'Sensor Pipelines · Anomaly Detection · C++ · Edge Computing',
    imageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&h=2400&q=85',
    projectLink: '#/project/safe-drive-tech',
  },
  {
    id: 'groundwater-ml',
    title: 'Groundwater Data Imputation',
    category: 'Hydro-Informatics ML Research',
    tags: 'Spatial Imputation · Time-Series · Chao Phraya Basin · Kriging',
    imageUrl: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1600&h=2400&q=85',
    projectLink: '#/project/groundwater-ml',
  },
  {
    id: 'kaggle-python',
    title: 'Vectorized Analytics Pipelines',
    category: 'Certified Python Specialist',
    tags: 'NumPy · Pandas · Vectorization · Algorithmic Complexity',
    imageUrl: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=1600&h=2400&q=85',
  },
  {
    id: 'kaggle-ml',
    title: 'Machine Learning Ensembles',
    category: 'ML Foundations & Evaluation',
    tags: 'Cross-Validation · Hyperparameter Tuning · Kaggle Certified',
    imageUrl: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=1600&h=2400&q=85',
  },
  {
    id: 'sih-tourism',
    title: 'Smart Digital Platform · SIH',
    category: 'Eco & Cultural Discovery Platform',
    tags: 'Geospatial Analytics · React · Cloud Architecture',
    imageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1600&h=2400&q=85',
  },
];

const CODING_SYMBOLS = ['∞', '{}', '[]', '//', '<>', '&&', '∇', '∑', 'λ'];

export const FluidScrollLanding: React.FC = () => {
  const spacerRef = useRef<HTMLDivElement>(null);
  const fixedContainerRef = useRef<HTMLDivElement>(null);
  const heroContainerRef = useRef<HTMLDivElement>(null);
  const leftPanelRef = useRef<HTMLDivElement>(null);
  const rightPanelRef = useRef<HTMLDivElement>(null);
  const leftImgRef = useRef<HTMLImageElement>(null);
  const rightImgRef = useRef<HTMLImageElement>(null);
  const blackPanelRef = useRef<HTMLDivElement>(null);
  const galleryInnerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cursorRef = useRef<HTMLDivElement>(null);
  const cursorRingRef = useRef<HTMLDivElement>(null);
  const cursorDotRef = useRef<HTMLDivElement>(null);
  const whiteOverlayRef = useRef<HTMLDivElement>(null);
  const outroBuyRef = useRef<HTMLButtonElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);
  const circleSymbolRef = useRef<HTMLSpanElement>(null);

  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [activeZone, setActiveZone] = useState<'left' | 'center' | 'right'>('center');

  // Smooth mouse coordinates, interaction states, and RAF state
  const mouseTargetRef = useRef({ x: 0, y: 0 });
  const mouseLerpRef = useRef({ x: 0, y: 0 });
  const isHoveringRef = useRef(false);
  const isMouseDownRef = useRef(false);
  const scrollYLerpRef = useRef(0);
  const lastSymbolUpdateRef = useRef(0);

  useEffect(() => {
    // Detect touch device
    const hasTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    setIsTouchDevice(hasTouch);

    // Track mouse with interactive element detection
    const handleMouseMove = (e: MouseEvent) => {
      mouseTargetRef.current = { x: e.clientX, y: e.clientY };
      setMousePos({ x: e.clientX, y: e.clientY });

      const target = e.target as HTMLElement | null;
      const isInteractive = !!target?.closest?.('.bp-card, button, a, input, select, textarea, [role="button"], [tabindex="0"]');
      isHoveringRef.current = isInteractive;

      if (cursorRingRef.current && cursorDotRef.current) {
        cursorRingRef.current.style.transitionDuration = '180ms';
        if (isInteractive) {
          cursorRingRef.current.style.transform = isMouseDownRef.current ? 'scale(1.35)' : 'scale(1.6)';
          cursorRingRef.current.style.borderColor = 'rgba(6, 182, 212, 1)';
          cursorRingRef.current.style.opacity = '1';
          cursorDotRef.current.style.opacity = '1';
        } else {
          cursorRingRef.current.style.transform = isMouseDownRef.current ? 'scale(0.85)' : 'scale(1)';
          cursorRingRef.current.style.borderColor = 'rgba(255, 255, 255, 0.65)';
          cursorRingRef.current.style.opacity = '0.65';
          cursorDotRef.current.style.opacity = '0.85';
        }
      }

      // Determine hero split zone (desktop only)
      if (!hasTouch) {
        const W = window.innerWidth;
        if (e.clientX < W * 0.44) {
          setActiveZone('left');
        } else if (e.clientX > W * 0.56) {
          setActiveZone('right');
        } else {
          setActiveZone('center');
        }
      }
    };

    // Mousedown animation
    const handleMouseDown = () => {
      isMouseDownRef.current = true;
      if (cursorRingRef.current) {
        cursorRingRef.current.style.transitionDuration = '120ms';
        cursorRingRef.current.style.transform = isHoveringRef.current ? 'scale(1.35)' : 'scale(0.85)';
      }
    };

    // Mouseup animation
    const handleMouseUp = () => {
      isMouseDownRef.current = false;
      if (cursorRingRef.current) {
        cursorRingRef.current.style.transitionDuration = '120ms';
        cursorRingRef.current.style.transform = isHoveringRef.current ? 'scale(1.6)' : 'scale(1)';
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    // Calculate dynamic spacer height: calibrated for fluid traversal
    const updateSpacerHeight = () => {
      if (!spacerRef.current || !galleryInnerRef.current) return;
      const vh = window.innerHeight;
      const wrapHeight = galleryInnerRef.current.scrollHeight || (vh * 3);
      const maxScroll = Math.max(0, wrapHeight - vh);
      // Hero phase (vh) + Gallery phase (maxScroll) + Outro phase (1.6 * vh)
      const totalHeight = vh + maxScroll + (1.6 * vh);
      spacerRef.current.style.height = `${totalHeight}px`;
    };

    updateSpacerHeight();
    window.addEventListener('resize', updateSpacerHeight);

    // Main RAF Render Loop
    let rafId: number;

    const render = () => {
      const vh = window.innerHeight;
      const targetScrollY = window.scrollY || 0;
      // Fluid liquid scroll lerp
      scrollYLerpRef.current += (targetScrollY - scrollYLerpRef.current) * 0.14;
      const scrollY = Math.abs(targetScrollY - scrollYLerpRef.current) < 0.1 ? targetScrollY : scrollYLerpRef.current;

      const wrapHeight = galleryInnerRef.current?.scrollHeight || (vh * 3);
      const maxScroll = Math.max(0, wrapHeight - vh);
      const totalHeight = vh + maxScroll + (1.6 * vh);

      if (scrollY >= totalHeight) {
        if (fixedContainerRef.current) {
          fixedContainerRef.current.style.display = 'none';
        }
        rafId = requestAnimationFrame(render);
        return;
      } else {
        if (fixedContainerRef.current && fixedContainerRef.current.style.display === 'none') {
          fixedContainerRef.current.style.display = 'block';
        }
      }

      // Lerp mouse cursor
      mouseLerpRef.current.x += (mouseTargetRef.current.x - mouseLerpRef.current.x) * 0.2;
      mouseLerpRef.current.y += (mouseTargetRef.current.y - mouseLerpRef.current.y) * 0.2;

      if (cursorRef.current && !hasTouch) {
        cursorRef.current.style.transform = `translate3d(${mouseLerpRef.current.x}px, ${mouseLerpRef.current.y}px, 0) translate(-50%, -50%)`;
      }

      // ─── SECTION 1: HERO PHASE (0 <= scrollY <= vh) ───
      if (scrollY <= vh) {
        // Hero visible
        if (heroContainerRef.current) {
          heroContainerRef.current.style.display = 'block';
          heroContainerRef.current.style.opacity = '1';
        }

        // Black panel slides up from 100vh to 0vh
        const panelTranslateY = vh - scrollY;
        if (blackPanelRef.current) {
          blackPanelRef.current.style.transform = `translate3d(0, ${panelTranslateY}px, 0)`;
        }

        if (galleryInnerRef.current) {
          galleryInnerRef.current.style.transform = `translate3d(0, 0, 0)`;
        }

        // Outro elements hidden
        if (whiteOverlayRef.current) whiteOverlayRef.current.style.opacity = '0';
        if (outroBuyRef.current) outroBuyRef.current.style.transform = 'scale(0)';
        if (footerRef.current) footerRef.current.style.opacity = '0';

        // Interactive Parallax Scrub on Hero Panels
        if (!hasTouch) {
          const W = window.innerWidth;
          const H = window.innerHeight;
          const normX = (mouseTargetRef.current.x / W - 0.5) * 2; // -1 to 1
          const normY = (mouseTargetRef.current.y / H - 0.5) * 2; // -1 to 1

          if (leftImgRef.current) {
            leftImgRef.current.style.transform = `translate3d(${normX * 8}px, ${normY * 6}px, 0) scale(1.04)`;
          }
          if (rightImgRef.current) {
            rightImgRef.current.style.transform = `translate3d(${normX * -8}px, ${normY * 6}px, 0) scale(1.04)`;
          }
        }
      }
      // ─── SECTION 2: GALLERY PHASE (vh < scrollY <= vh + maxScroll) ───
      else if (scrollY > vh && scrollY <= vh + maxScroll) {
        // Black panel covers screen
        if (blackPanelRef.current) {
          blackPanelRef.current.style.transform = `translate3d(0, 0, 0)`;
        }

        // Hide hero to optimize GPU
        if (heroContainerRef.current) {
          heroContainerRef.current.style.display = 'none';
        }

        // Inner gallery translates up
        const galleryY = -(scrollY - vh);
        if (galleryInnerRef.current) {
          galleryInnerRef.current.style.transform = `translate3d(0, ${galleryY}px, 0)`;
        }

        // Card scaling algorithm based on viewport center distance
        const centerY = vh / 2;
        cardRefs.current.forEach((card) => {
          if (!card) return;
          const rect = card.getBoundingClientRect();
          const cardCenter = rect.top + rect.height / 2;
          const dist = Math.abs(cardCenter - centerY);
          const normalized = dist / (vh * 0.65);
          const scale = Math.max(0.78, Math.min(1.0, 1.0 - (normalized * 0.22)));
          card.style.transform = `scale(${scale})`;
        });

        // Outro elements hidden
        if (whiteOverlayRef.current) whiteOverlayRef.current.style.opacity = '0';
        if (outroBuyRef.current) outroBuyRef.current.style.transform = 'scale(0)';
        if (footerRef.current) footerRef.current.style.opacity = '0';
      }
      // ─── SECTION 3: OUTRO PHASE (scrollY > vh + maxScroll) ───
      else {
        // Black panel locked
        if (blackPanelRef.current) {
          blackPanelRef.current.style.transform = `translate3d(0, 0, 0)`;
        }

        // Gallery locked at bottom
        if (galleryInnerRef.current) {
          galleryInnerRef.current.style.transform = `translate3d(0, ${-maxScroll}px, 0)`;
        }

        // Outro progress from 0 to 1
        const outroScroll = scrollY - (vh + maxScroll);
        const outroProgress = Math.max(0, Math.min(1, outroScroll / (1.2 * vh)));

        // White overlay and synchronized footer fade in
        const overlayAlpha = Math.max(0, Math.min(1, (outroProgress - 0.12) / 0.65));
        if (whiteOverlayRef.current) {
          whiteOverlayRef.current.style.opacity = `${overlayAlpha}`;
        }

        // "view" button scales in
        if (outroBuyRef.current) {
          const btnScale = Math.max(0, Math.min(1, (outroProgress - 0.2) / 0.55));
          outroBuyRef.current.style.transform = `scale(${btnScale})`;
        }

        // Footer fades in
        if (footerRef.current) {
          footerRef.current.style.opacity = `${overlayAlpha}`;
        }
      }

      // Randomize mathematical / coding symbol on scroll (throttled 80ms)
      const now = performance.now();
      if (now - lastSymbolUpdateRef.current > 80 && circleSymbolRef.current) {
        lastSymbolUpdateRef.current = now;
        const randomSym = CODING_SYMBOLS[Math.floor(Math.random() * CODING_SYMBOLS.length)];
        circleSymbolRef.current.textContent = randomSym;
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('resize', updateSpacerHeight);
    };
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToFullPortfolio = () => {
    scrollToSection('work');
  };

  return (
    <>
      {/* ─── DYNAMIC SCROLL SPACER ─── */}
      <div
        id="scroll-spacer"
        ref={spacerRef}
        className="relative bg-black select-none pointer-events-auto"
        style={{
          minHeight: '350vh',
          WebkitFontSmoothing: 'antialiased',
          textRendering: 'optimizeLegibility',
        }}
      >
        {/* ─── FIXED VIEWPORT WORKSPACE ─── */}
        <div ref={fixedContainerRef} className="fixed inset-0 w-full h-full overflow-hidden bg-black select-none z-0">
          {/* ══════════════════════════════════════════
              1A. CUSTOM CURSOR (DESKTOP ONLY — 16px ring + 3px dot)
              ══════════════════════════════════════════ */}
          {!isTouchDevice && (
            <div
              ref={cursorRef}
              className="fixed top-0 left-0 pointer-events-none z-50 select-none will-change-transform"
              style={{
                mixBlendMode: 'difference',
                opacity: mousePos.x >= 0 ? 1 : 0,
                transition: 'opacity 200ms ease',
              }}
            >
              <div
                ref={cursorRingRef}
                className="w-4 h-4 rounded-full border-[1.5px] border-white/65 flex items-center justify-center will-change-transform transition-all duration-[180ms] ease-out"
              >
                <div
                  ref={cursorDotRef}
                  className="w-[3px] h-[3px] rounded-full bg-white opacity-85 transition-opacity duration-[180ms] ease-out"
                />
              </div>
            </div>
          )}

          {/* ══════════════════════════════════════════
              1B. AUTHENTIC HERO CONTAINER (SPLIT SCREEN LAB)
              ══════════════════════════════════════════ */}
          <div
            ref={heroContainerRef}
            className="fixed inset-0 w-full h-full pointer-events-none overflow-hidden transition-opacity duration-300 z-0 bg-neutral-950"
          >
            {/* DESKTOP SPLIT VIEW */}
            <div className="hidden md:flex w-full h-full relative">
              {/* LEFT HALF: COMPUTATIONAL AERODYNAMICS & CFD LAB */}
              <div
                ref={leftPanelRef}
                className={`relative w-1/2 h-full overflow-hidden border-r border-cyan/20 transition-all duration-500 ${
                  activeZone === 'left' ? 'opacity-100 brightness-105' : activeZone === 'right' ? 'opacity-70 brightness-90' : 'opacity-90'
                }`}
              >
                <img
                  ref={leftImgRef}
                  src="./assets/images/tanishk_hero_left.webp"
                  alt="Aerospace & Computational Fluid Dynamics Laboratory"
                  className="w-full h-full object-cover object-center will-change-transform transition-transform duration-700 ease-out"
                  onError={(e) => {
                    // Fallback to JPG
                    (e.target as HTMLImageElement).src = './assets/images/tanishk_hero_left.jpg';
                  }}
                />

                {/* Subtle Technical Vignette & Scanlines */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/50 pointer-events-none" />

                {/* Left Telemetry HUD Callouts */}
                <div
                  className={`absolute bottom-28 left-10 space-y-2 font-mono text-[11px] transition-all duration-300 ${
                    activeZone === 'left' ? 'opacity-100 translate-x-0 text-cyan' : 'opacity-40 -translate-x-2 text-white/70'
                  }`}
                >
                  <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-black/70 backdrop-blur-md border border-cyan/40">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan animate-pulse" />
                    <span className="font-semibold tracking-wider">AEROSPACE DYNAMICS // CFD HEATMAPS</span>
                  </div>
                  <div className="text-[10px] text-white/60 tracking-wider">
                    ORBITAL MECHANICS · 6-DOF FLIGHT TELEMETRY · AIRFOIL PRESSURE GRIDS
                  </div>
                </div>
              </div>

              {/* RIGHT HALF: TANISHK SHARMA SEATED AT MACHINE LEARNING CONSOLE */}
              <div
                ref={rightPanelRef}
                className={`relative w-1/2 h-full overflow-hidden transition-all duration-500 ${
                  activeZone === 'right' ? 'opacity-100 brightness-105' : activeZone === 'left' ? 'opacity-70 brightness-90' : 'opacity-90'
                }`}
              >
                <img
                  ref={rightImgRef}
                  src="./assets/images/tanishk_hero_right.webp"
                  alt="Tanishk Sharma at High-Performance Machine Learning Console"
                  className="w-full h-full object-cover object-center will-change-transform transition-transform duration-700 ease-out"
                  onError={(e) => {
                    // Fallback to JPG
                    (e.target as HTMLImageElement).src = './assets/images/tanishk_hero_right.jpg';
                  }}
                />

                {/* Subtle Technical Vignette */}
                <div className="absolute inset-0 bg-gradient-to-l from-black/60 via-black/20 to-transparent pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/50 pointer-events-none" />

                {/* Right Telemetry HUD Callouts */}
                <div
                  className={`absolute bottom-28 right-10 space-y-2 font-mono text-[11px] text-right transition-all duration-300 ${
                    activeZone === 'right' ? 'opacity-100 translate-x-0 text-emerald-400' : 'opacity-40 translate-x-2 text-white/70'
                  }`}
                >
                  <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-black/70 backdrop-blur-md border border-emerald-500/40">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="font-semibold tracking-wider">MACHINE LEARNING & SYSTEMS ARCHITECTURE</span>
                  </div>
                  <div className="text-[10px] text-white/60 tracking-wider">
                    DEEP ENSEMBLES · FASTAPI INFERENCE · CLOUD SQL ARCHITECTURE
                  </div>
                </div>
              </div>

              {/* CENTER DIVIDER SEAM WITH STATUS PULSE */}
              <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px bg-gradient-to-b from-transparent via-cyan/40 to-transparent pointer-events-none flex flex-col items-center justify-center">
                <div className="px-2 py-1 rounded-full bg-black/80 border border-cyan/40 backdrop-blur-md font-mono text-[9px] text-cyan tracking-widest uppercase">
                  {activeZone === 'left' ? 'FLIGHT LAB' : activeZone === 'right' ? 'ML CONSOLE' : 'DUAL CONVERGENCE'}
                </div>
              </div>
            </div>

            {/* MOBILE UNIFIED CINEMATIC HERO VIEW */}
            <div className="flex md:hidden w-full h-full relative">
              <img
                src="./assets/images/tanishk_hero_graded.webp"
                alt="Tanishk Sharma in Aerospace & ML Laboratory"
                className="w-full h-full object-cover object-[48%_center]"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = './assets/images/tanishk_hero_graded.jpg';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/60 pointer-events-none" />

              {/* Mobile Status Tag */}
              <div className="absolute bottom-24 left-6 right-6 font-mono text-[10px] space-y-1.5 text-center">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/80 border border-cyan/40 text-cyan">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan animate-pulse" />
                  <span>DATA SCIENCE · SYSTEMS · AEROSPACE</span>
                </div>
              </div>
            </div>
          </div>

          {/* ══════════════════════════════════════════
              SECTION 2: BLACK PANEL (PROJECT GALLERY)
              ══════════════════════════════════════════ */}
          <div
            ref={blackPanelRef}
            className="fixed inset-0 w-full h-full bg-black z-10 overflow-hidden"
            style={{ transform: 'translate3d(0, 100vh, 0)' }}
          >
            {/* INNER GALLERY WRAPPER */}
            <div
              ref={galleryInnerRef}
              className="absolute top-0 left-0 w-full min-h-screen px-4 sm:px-8 md:px-14 pt-28 pb-48"
            >
              {/* Header Label inside Gallery */}
              <div className="max-w-7xl mx-auto mb-10 flex items-center justify-between border-b border-white/10 pb-4 font-mono text-xs text-white/60">
                <span className="uppercase tracking-widest flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan animate-pulse" />
                  <span>CURATED SYSTEMS & ML REPERTORY · 11 WORKS</span>
                </span>
                <div className="flex items-center gap-4">
                  <span className="hidden sm:inline text-white/40">SCROLL TO TRAVERSE ARCHIVE ↓</span>
                  <button
                    onClick={scrollToFullPortfolio}
                    className="text-cyan hover:underline cursor-pointer flex items-center gap-1 font-semibold"
                  >
                    <span>Jump to Full Index</span>
                    <ArrowRight size={12} />
                  </button>
                </div>
              </div>

              {/* Scattered Grid of 11 Project Cards */}
              <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8 items-start">
                {GALLERY_ITEMS.map((item, idx) => {
                  const isOffset = idx % 2 === 1;

                  return (
                    <div
                      key={item.id}
                      ref={(el) => (cardRefs.current[idx] = el)}
                      className={`bp-card relative group rounded-xl overflow-hidden aspect-[2/3] bg-neutral-950 border border-white/15 transition-all duration-300 shadow-2xl cursor-pointer hover:border-cyan/50 ${
                        isOffset ? 'sm:mt-10' : 'mt-0'
                      }`}
                      onClick={() => {
                        if (item.projectLink) {
                          window.location.hash = item.projectLink.replace('#', '');
                        } else {
                          scrollToFullPortfolio();
                        }
                      }}
                    >
                      {/* Image Thumbnail */}
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        loading="lazy"
                        className="w-full h-full object-cover object-center group-hover:scale-[1.06] transition-transform duration-700 ease-out opacity-85 group-hover:opacity-100"
                      />

                      {/* Card ID Badge */}
                      <div className="absolute top-3 left-3 px-2 py-0.5 rounded bg-black/75 backdrop-blur-md border border-white/20 font-mono text-[10px] text-white opacity-80 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-1.5">
                        <span>{idx < 9 ? `0${idx + 1}` : idx + 1}</span>
                        {item.externalLink && (
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" title="Live Deployed Platform" />
                        )}
                      </div>

                      {/* Desktop Hover Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent p-4 sm:p-5 flex flex-col justify-end opacity-95 sm:opacity-0 group-hover:opacity-100 transition-all duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)]">
                        <div className="font-mono text-[10px] text-cyan uppercase tracking-wider mb-1 font-semibold">
                          {item.category}
                        </div>
                        <h3 className="font-['Inter_Tight'] font-medium text-sm sm:text-base text-white tracking-tight leading-snug">
                          {item.title}
                        </h3>
                        <div className="font-mono text-[10px] text-white/50 mt-1 line-clamp-1">
                          {item.tags}
                        </div>
                        <div className="mt-3 flex items-center justify-between text-xs font-mono font-bold pt-2 border-t border-white/10">
                          <span className="text-white group-hover:translate-x-1 transition-transform duration-200 flex items-center gap-1">
                            <span>Inspect System</span>
                            <ArrowRight size={12} />
                          </span>
                          {item.externalLink && (
                            <a
                              href={item.externalLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="text-emerald-400 hover:text-emerald-300 flex items-center gap-1 text-[11px]"
                              title="Launch Live App"
                            >
                              <span>Live</span>
                              <ExternalLink size={11} />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* ══════════════════════════════════════════
              1I. WHITE OVERLAY AT OUTRO
              ══════════════════════════════════════════ */}
          <div
            ref={whiteOverlayRef}
            className="fixed inset-0 bg-white pointer-events-none z-30 opacity-0 transition-opacity duration-[450ms] ease-[cubic-bezier(0.25,0.1,0.25,1)]"
          />

          {/* ══════════════════════════════════════════
              1F. OUTRO "VIEW" CTA BUTTON (SCALES IN)
              ══════════════════════════════════════════ */}
          <button
            id="outro-buy"
            ref={outroBuyRef}
            onClick={scrollToFullPortfolio}
            className="fixed z-40 cursor-pointer pointer-events-auto outline-none transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] right-6 sm:right-10 bottom-16 sm:bottom-20 px-8 sm:px-14 py-4 sm:py-6 rounded-full bg-white shadow-2xl hover:scale-105"
            style={{
              mixBlendMode: 'exclusion',
              transform: 'scale(0)',
            }}
            aria-label="View Full Technical Portfolio"
          >
            <span className="font-['Inter_Tight'] font-medium text-5xl sm:text-7xl md:text-[110px] text-black select-none tracking-tight block leading-none lowercase">
              view
            </span>
          </button>

          {/* ══════════════════════════════════════════
              1J. OUTRO FOOTER (FADES IN)
              ══════════════════════════════════════════ */}
          <div
            ref={footerRef}
            className="fixed left-4 sm:left-8 bottom-6 sm:bottom-8 z-40 pointer-events-none opacity-0 transition-opacity duration-[450ms] ease-[cubic-bezier(0.25,0.1,0.25,1)] font-['Inter_Tight'] font-medium text-xs sm:text-sm text-white tracking-wider flex items-center gap-6"
            style={{ mixBlendMode: 'exclusion' }}
          >
            <span>TANISHK SHARMA (C) 2026</span>
            <span>PORTFOLIO</span>
          </div>

          {/* ══════════════════════════════════════════
              1B. LOGO (TOP LEFT)
              ══════════════════════════════════════════ */}
          <div
            className="fixed top-6 left-6 md:top-8 md:left-10 z-20 pointer-events-none anim-stagger"
            style={{ mixBlendMode: 'exclusion', animationDelay: '0s' }}
          >
            <div className="w-[124px] sm:w-[266px] md:w-[355px]">
              <svg
                viewBox="0 0 355 110"
                className="w-full h-auto fill-white"
                aria-label="D A T A · S C I Brand Mark"
              >
                {/* Data Node Graph Glyph */}
                <path d="M24 16 H68 C88 16 102 28 102 54 C102 80 88 92 68 92 H24 Z M42 32 V76 H66 C78 76 84 68 84 54 C84 40 78 32 66 32 Z" />
                <circle cx="68" cy="54" r="8" fill="white" />
                <circle cx="42" cy="40" r="4" fill="white" />
                <circle cx="42" cy="68" r="4" fill="white" />
                <line x1="46" y1="40" x2="60" y2="50" stroke="white" strokeWidth="2.5" />
                <line x1="46" y1="68" x2="60" y2="58" stroke="white" strokeWidth="2.5" />

                {/* Typography Wordmark "D A T A · S C I" */}
                <text
                  x="120"
                  y="52"
                  fill="white"
                  fontFamily="'Inter Tight', sans-serif"
                  fontWeight="500"
                  fontSize="28"
                  letterSpacing="0.28em"
                >
                  DATA·SCI
                </text>
                <text
                  x="122"
                  y="80"
                  fill="white"
                  fontFamily="'Inter Tight', sans-serif"
                  fontWeight="500"
                  fontSize="12"
                  letterSpacing="0.4em"
                  opacity="0.8"
                >
                  SYSTEMS & MODELS
                </text>
              </svg>
            </div>
          </div>

          {/* ══════════════════════════════════════════
              1C. CAPTION (BELOW LOGO, LEFT SIDE)
              ══════════════════════════════════════════ */}
          <div
            className="fixed top-28 md:top-36 left-6 md:left-10 z-20 pointer-events-none max-w-[260px] sm:max-w-[300px] anim-stagger"
            style={{ mixBlendMode: 'exclusion', animationDelay: '0.18s' }}
          >
            <p className="font-['Inter_Tight'] font-medium text-xs text-white leading-[140%] tracking-[-0.04em] opacity-90">
              I turn raw data into decisions — building ML models, exploring datasets, and telling stories with code. B.Tech CSE (Data Science) student · Aerospace Minor.
            </p>
          </div>

          {/* ══════════════════════════════════════════
              1D. HEADER NAVIGATION (TOP RIGHT)
              ══════════════════════════════════════════ */}
          <div
            className="fixed top-6 right-6 md:top-8 md:right-10 z-20 flex items-center gap-5 sm:gap-7 font-['Inter_Tight'] font-medium text-xs text-white anim-stagger"
            style={{ mixBlendMode: 'exclusion', animationDelay: '0.36s' }}
          >
            {/* WORK LINK */}
            <a
              href="#work"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('work');
              }}
              className="pointer-events-auto hover:opacity-70 transition-opacity tracking-wider cursor-pointer font-mono"
            >
              WORK
            </a>

            {/* EXPERIENCE LINK */}
            <a
              href="#experience"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('experience');
              }}
              className="hidden sm:inline-block pointer-events-auto hover:opacity-70 transition-opacity tracking-wider cursor-pointer font-mono"
            >
              EXPERIENCE
            </a>

            {/* ABOUT LINK */}
            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('about');
              }}
              className="pointer-events-auto hover:opacity-70 transition-opacity tracking-wider cursor-pointer font-mono"
            >
              ABOUT
            </a>

            {/* RESUME LINK */}
            <a
              href={contactInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pointer-events-auto flex items-center gap-1.5 hover:opacity-70 transition-opacity tracking-wider cursor-pointer font-mono"
            >
              <svg viewBox="0 0 16 12" className="w-3.5 h-3 fill-white">
                <rect y="0" width="16" height="1.8" />
                <rect y="5" width="16" height="1.8" />
                <rect y="10" width="16" height="1.8" />
              </svg>
              <span>[ RESUME ]</span>
            </a>
          </div>

          {/* ══════════════════════════════════════════
              1E. QUICK-ACCESS BOTTOM-CENTER TRAVERSAL PILL
              ══════════════════════════════════════════ */}
          <div
            className="fixed bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 z-20 pointer-events-auto flex items-center gap-3 anim-stagger"
            style={{ mixBlendMode: 'exclusion', animationDelay: '0.45s' }}
          >
            <button
              onClick={() => scrollToSection('work')}
              className="px-4 py-1.5 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md border border-white/30 text-white font-mono text-[10px] tracking-widest uppercase transition-all duration-200 cursor-pointer flex items-center gap-1.5 hover:scale-105"
            >
              <span>Explore Systems Archive</span>
              <span className="text-cyan">↓</span>
            </button>

            <a
              href="https://viveka-khaki.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white font-mono text-[10px] tracking-wider transition-all duration-200"
            >
              <span>Live VIVEKA</span>
              <ExternalLink size={10} />
            </a>
          </div>

          {/* ══════════════════════════════════════════
              1F. PRODUCT INFO (STUDENT IDENTITY PANEL)
              ══════════════════════════════════════════ */}
          <div
            id="outro-info"
            className="fixed z-20 pointer-events-none right-6 md:right-8 bottom-12 md:bottom-20 w-auto md:w-[330px] flex flex-col items-end md:items-start anim-stagger"
            style={{ mixBlendMode: 'exclusion', animationDelay: '0.54s' }}
          >
            {/* Top Block with Circle Symbol */}
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 md:w-[30px] md:h-[30px] rounded-full border-[2.5px] border-white flex items-center justify-center shrink-0">
                <span
                  id="circle-symbol"
                  ref={circleSymbolRef}
                  className="font-['Inter_Tight'] font-medium text-xs md:text-sm text-white select-none leading-none"
                >
                  ∞
                </span>
              </div>

              <div className="font-['Inter_Tight'] font-medium text-lg sm:text-2xl md:text-[30px] text-white uppercase tracking-tight leading-none text-right md:text-left">
                B.TECH · CSE<br />
                DATA SCIENCE
              </div>
            </div>

            {/* Sub-label: Graduation Year */}
            <div className="font-['Inter_Tight'] font-medium text-5xl sm:text-6xl md:text-[80px] text-white tracking-tighter leading-none mt-2">
              2026
            </div>
          </div>
        </div>
      </div>

      {/* ─── FULL PORTFOLIO HUB CONNECTOR ─── */}
      <div id="full-portfolio" className="relative z-10 bg-surface-deep">
        {/* Visual Continuity Anchor Banner */}
        <div className="max-w-6xl mx-auto px-6 pt-24 pb-8 flex items-center justify-between border-b border-line">
          <div className="font-mono text-xs text-content-muted uppercase tracking-widest flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan animate-pulse" />
            <span>FULL TECHNICAL ARCHIVE & CREDENTIALS</span>
          </div>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="font-mono text-xs text-cyan hover:underline cursor-pointer"
          >
            ↑ RETURN TO FLUID CINEMATIC VIEW
          </button>
        </div>
      </div>
    </>
  );
};
