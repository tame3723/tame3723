import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { contactInfo } from '../data/skills';

// 10 Curated Project Gallery Items mapped to the provided Higgs/CloudFront image assets
interface GalleryItem {
  id: string;
  title: string;
  category: string;
  tags: string;
  imageUrl: string;
  projectLink?: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'viveka',
    title: 'VIVEKA · Himalayan Decision Intelligence',
    category: 'Dual-System Platform (PWA & Shodh)',
    tags: 'React 18 · PWA · Speech Engine · Supabase · Multi-LLM',
    imageUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1600&h=2400&q=85',
    projectLink: '#/project/viveka',
  },
  {
    id: 'edupredict-ai',
    title: 'EduPredict AI · Academic Forecaster',
    category: 'Predictive ML Platform',
    tags: 'Python · XGBoost · CatBoost · LightGBM',
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1600&h=2400&q=85',
    projectLink: '#/project/edupredict-ai',
  },
  {
    id: 'algo-analyzer',
    title: 'Algorithm Performance Suite',
    category: 'Computational Profiling',
    tags: 'JavaScript · Data Structures · Big-O',
    imageUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1600&h=2400&q=85',
    projectLink: '#/project/algorithm-performance-analyzer',
  },
  {
    id: 'uudms',
    title: 'UUDMS · State Power Utility',
    category: 'Enterprise Infrastructure',
    tags: 'SQL · Database Architecture · RTDAS · RBAC',
    imageUrl: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1600&h=2400&q=85',
    projectLink: '#/project/uudms',
  },
  {
    id: 'graph-coloring',
    title: 'Graph Coloring Laboratory',
    category: 'Discrete Heuristic Visualizer',
    tags: 'React · TypeScript · D3.js · Topology',
    imageUrl: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=1600&h=2400&q=85',
    projectLink: '#/project/graph-coloring-lab',
  },
  {
    id: 'techsphere-analytics',
    title: 'TechSphere Analytics · 1.34M Postings',
    category: 'Large-Scale NLP Intelligence',
    tags: 'Python · Pandas · NLP · Entity Extraction',
    imageUrl: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=1600&h=2400&q=85',
    projectLink: '#/project/techsphere-analytics',
  },
  {
    id: 'safe-drive-tech',
    title: 'Safe Drive Tech · Intelligent Safety',
    category: 'Embedded Telemetry & ML',
    tags: 'Sensor Pipelines · Anomaly Detection · C++',
    imageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&h=2400&q=85',
  },
  {
    id: 'groundwater-ml',
    title: 'Groundwater Data Imputation',
    category: 'Hydro-Informatics ML Research',
    tags: 'Spatial Imputation · Time-Series · Chao Phraya Basin',
    imageUrl: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1600&h=2400&q=85',
  },
  {
    id: 'kaggle-python',
    title: 'Vectorized Analytics Pipelines',
    category: 'Certified Python Specialist',
    tags: 'NumPy · Pandas · Vectorization · Kaggle',
    imageUrl: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=1600&h=2400&q=85',
  },
  {
    id: 'kaggle-ml',
    title: 'Machine Learning Ensembles',
    category: 'ML Foundations & Evaluation',
    tags: 'Cross-Validation · Hyperparameter Tuning · Kaggle',
    imageUrl: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=1600&h=2400&q=85',
  },
  {
    id: 'sih-tourism',
    title: 'Smart Digital Platform · SIH',
    category: 'Eco & Cultural Discovery',
    tags: 'Geospatial Analytics · React · Cloud Architecture',
    imageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1600&h=2400&q=85',
  },
];

const CODING_SYMBOLS = ['∞', '{}', '[]', '//', '<>', '&&'];

export const FluidScrollLanding: React.FC = () => {
  const spacerRef = useRef<HTMLDivElement>(null);
  const fixedContainerRef = useRef<HTMLDivElement>(null);
  const videoContainerRef = useRef<HTMLDivElement>(null);
  const leftVideoRef = useRef<HTMLVideoElement>(null);
  const rightVideoRef = useRef<HTMLVideoElement>(null);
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

  // Smooth mouse coordinates, interaction states, and RAF state
  const mouseTargetRef = useRef({ x: 0, y: 0 });
  const mouseLerpRef = useRef({ x: 0, y: 0 });
  const isHoveringRef = useRef(false);
  const isMouseDownRef = useRef(false);
  const scrollYLerpRef = useRef(0);
  const lastSymbolUpdateRef = useRef(0);

  useEffect(() => {
    // Detect touch
    const hasTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    setIsTouchDevice(hasTouch);

    // Track mouse with interactive element detection (1.6x scale on hover)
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
          cursorRingRef.current.style.borderColor = 'rgba(255, 255, 255, 1)';
          cursorRingRef.current.style.opacity = '1';
          cursorDotRef.current.style.opacity = '1';
        } else {
          cursorRingRef.current.style.transform = isMouseDownRef.current ? 'scale(0.85)' : 'scale(1)';
          cursorRingRef.current.style.borderColor = 'rgba(255, 255, 255, 0.65)';
          cursorRingRef.current.style.opacity = '0.65';
          cursorDotRef.current.style.opacity = '0.85';
        }
      }
    };

    // Mousedown animation (scale to 0.85x over 120ms)
    const handleMouseDown = () => {
      isMouseDownRef.current = true;
      if (cursorRingRef.current) {
        cursorRingRef.current.style.transitionDuration = '120ms';
        cursorRingRef.current.style.transform = isHoveringRef.current ? 'scale(1.35)' : 'scale(0.85)';
      }
    };

    // Mouseup animation (returns to 1x / 1.6x over 120ms)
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

    // Calculate dynamic spacer height
    const updateSpacerHeight = () => {
      if (!spacerRef.current || !galleryInnerRef.current) return;
      const vh = window.innerHeight;
      const wrapHeight = galleryInnerRef.current.scrollHeight || (vh * 3.5);
      const maxScroll = Math.max(0, wrapHeight - vh);
      // Formula: vh (hero phase) + maxScroll (gallery phase) + 2*vh (outro phase)
      const totalHeight = vh + maxScroll + (2 * vh);
      spacerRef.current.style.height = `${totalHeight}px`;
    };

    updateSpacerHeight();
    window.addEventListener('resize', updateSpacerHeight);

    // Main RAF Render Loop
    let rafId: number;

    const render = () => {
      const vh = window.innerHeight;
      const targetScrollY = window.scrollY || 0;
      // Global liquid scroll lerp (factor 0.12)
      scrollYLerpRef.current += (targetScrollY - scrollYLerpRef.current) * 0.12;
      const scrollY = Math.abs(targetScrollY - scrollYLerpRef.current) < 0.1 ? targetScrollY : scrollYLerpRef.current;

      const wrapHeight = galleryInnerRef.current?.scrollHeight || (vh * 3.5);
      const maxScroll = Math.max(0, wrapHeight - vh);
      const totalHeight = vh + maxScroll + (2 * vh);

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

      // Lerp mouse cursor (factor 0.18 per frame)
      mouseLerpRef.current.x += (mouseTargetRef.current.x - mouseLerpRef.current.x) * 0.18;
      mouseLerpRef.current.y += (mouseTargetRef.current.y - mouseLerpRef.current.y) * 0.18;

      if (cursorRef.current && !hasTouch) {
        cursorRef.current.style.transform = `translate3d(${mouseLerpRef.current.x}px, ${mouseLerpRef.current.y}px, 0) translate(-50%, -50%)`;
      }

      // ─── SECTION 1: HERO PHASE (0 <= scrollY <= vh) ───
      if (scrollY <= vh) {
        // Video visible
        if (videoContainerRef.current) {
          videoContainerRef.current.style.display = 'block';
          videoContainerRef.current.style.opacity = '1';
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
      }
      // ─── SECTION 2: GALLERY PHASE (vh < scrollY <= vh + maxScroll) ───
      else if (scrollY > vh && scrollY <= vh + maxScroll) {
        // Black panel fully covers screen
        if (blackPanelRef.current) {
          blackPanelRef.current.style.transform = `translate3d(0, 0, 0)`;
        }

        // Hide background video to optimize GPU & battery
        if (videoContainerRef.current) {
          videoContainerRef.current.style.display = 'none';
        }

        // Inner gallery wrapper translates up
        const galleryY = -(scrollY - vh);
        if (galleryInnerRef.current) {
          galleryInnerRef.current.style.transform = `translate3d(0, ${galleryY}px, 0)`;
        }

        // Card scaling algorithm: scale based on distance from viewport center
        const centerY = vh / 2;
        cardRefs.current.forEach((card) => {
          if (!card) return;
          const rect = card.getBoundingClientRect();
          const cardCenter = rect.top + rect.height / 2;
          const dist = Math.abs(cardCenter - centerY);
          const normalized = dist / (vh * 0.65);
          const scale = Math.max(0.72, Math.min(1.0, 1.0 - (normalized * 0.28)));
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
        const outroProgress = Math.max(0, Math.min(1, outroScroll / (1.5 * vh)));

        // White overlay and synchronized footer fade in
        const overlayAlpha = Math.max(0, Math.min(1, (outroProgress - 0.15) / 0.6));
        if (whiteOverlayRef.current) {
          whiteOverlayRef.current.style.opacity = `${overlayAlpha}`;
        }

        // "view" button scales in
        if (outroBuyRef.current) {
          const btnScale = Math.max(0, Math.min(1, (outroProgress - 0.25) / 0.5));
          outroBuyRef.current.style.transform = `scale(${btnScale})`;
        }

        // Footer fades in (synchronised with overlay fade, no additional delay)
        if (footerRef.current) {
          footerRef.current.style.opacity = `${overlayAlpha}`;
        }
      }

      // Randomize coding symbol on scroll (throttled 80ms)
      const now = performance.now();
      if (now - lastSymbolUpdateRef.current > 80 && circleSymbolRef.current) {
        lastSymbolUpdateRef.current = now;
        const randomSym = CODING_SYMBOLS[Math.floor(Math.random() * CODING_SYMBOLS.length)];
        circleSymbolRef.current.textContent = randomSym;
      }

      // Desktop Video Scrubbing with Dead-Zone
      if (!hasTouch && scrollY <= vh) {
        const W = window.innerWidth;
        const x = mouseTargetRef.current.x;

        // LEFT video scrub (0 to 0.45*W)
        if (x < W * 0.45 && leftVideoRef.current && leftVideoRef.current.duration) {
          const frac = Math.max(0, Math.min(1, x / (W * 0.45)));
          leftVideoRef.current.currentTime = frac * leftVideoRef.current.duration;
          leftVideoRef.current.style.opacity = '1';
          if (rightVideoRef.current) rightVideoRef.current.style.opacity = '0.4';
        }
        // DEAD ZONE (0.45*W to 0.55*W)
        else if (x >= W * 0.45 && x <= W * 0.55) {
          if (leftVideoRef.current) leftVideoRef.current.style.opacity = '0.7';
          if (rightVideoRef.current) rightVideoRef.current.style.opacity = '0.7';
        }
        // RIGHT video scrub (0.55*W to W)
        else if (x > W * 0.55 && rightVideoRef.current && rightVideoRef.current.duration) {
          const frac = Math.max(0, Math.min(1, (x - W * 0.55) / (W * 0.45)));
          rightVideoRef.current.currentTime = frac * rightVideoRef.current.duration;
          rightVideoRef.current.style.opacity = '1';
          if (leftVideoRef.current) leftVideoRef.current.style.opacity = '0.4';
        }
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

  const scrollToFullPortfolio = () => {
    const el = document.getElementById('full-portfolio');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* ─── DYNAMIC SCROLL SPACER ─── */}
      <div
        id="scroll-spacer"
        ref={spacerRef}
        className="relative bg-white select-none pointer-events-auto"
        style={{
          minHeight: '400vh',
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
              {/* 16px outer ring with 1.5px border */}
              <div
                ref={cursorRingRef}
                className="w-4 h-4 rounded-full border-[1.5px] border-white/65 flex items-center justify-center will-change-transform transition-all duration-[180ms] ease-out"
              >
                {/* 3px solid centre dot */}
                <div
                  ref={cursorDotRef}
                  className="w-[3px] h-[3px] rounded-full bg-white opacity-85 transition-opacity duration-[180ms] ease-out"
                />
              </div>
            </div>
          )}

          {/* ══════════════════════════════════════════
              1G & 1H. FULL-VIEWPORT VIDEO CONTAINER
              ══════════════════════════════════════════ */}
          <div
            ref={videoContainerRef}
            className="fixed inset-0 w-full h-full pointer-events-none overflow-hidden transition-opacity duration-300 z-0"
          >
            {/* LEFT VIDEO */}
            <div className="absolute top-0 left-0 w-1/2 h-full overflow-hidden border-r border-white/10">
              <video
                ref={leftVideoRef}
                src="https://d8j0ntlcm91z4.cloudfront.net/user_39ca84eAE1ODL9hbR5VhoEj8tBf/hf_20260625_154433_532a85d3-dabf-4265-b8bd-19ac6af31842.mp4"
                playsInline
                muted
                loop={isTouchDevice}
                autoPlay={isTouchDevice}
                preload="auto"
                className="w-full h-full object-cover transition-opacity duration-300 opacity-90"
              />
            </div>

            {/* RIGHT VIDEO */}
            <div className="absolute top-0 right-0 w-1/2 h-full overflow-hidden">
              <video
                ref={rightVideoRef}
                src="https://d8j0ntlcm91z4.cloudfront.net/user_39ca84eAE1ODL9hbR5VhoEj8tBf/hf_20260625_154401_a664f076-b971-4557-8728-40ef9ea4c49b.mp4"
                playsInline
                muted
                loop={isTouchDevice}
                autoPlay={isTouchDevice}
                preload="auto"
                className="w-full h-full object-cover transition-opacity duration-300 opacity-90"
              />
            </div>

            {/* Subtle Gradient Vignette */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60 pointer-events-none" />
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
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                  <span>CURATED DATA SCIENCE REPERTORY · 11 WORKS</span>
                </span>
                <span className="hidden sm:inline">SCROLL TO TRAVERSE ARCHIVE ↓</span>
              </div>

              {/* Scattered Grid of 10 Project Cards */}
              <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8 items-start">
                {GALLERY_ITEMS.map((item, idx) => {
                  // Editorial scattered offsets
                  const isOffset = idx % 2 === 1;

                  return (
                    <div
                      key={item.id}
                      ref={(el) => (cardRefs.current[idx] = el)}
                      className={`bp-card relative group rounded-xl overflow-hidden aspect-[2/3] bg-neutral-950 border border-white/15 transition-all duration-300 shadow-2xl cursor-pointer ${
                        isOffset ? 'sm:mt-12' : 'mt-0'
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
                      <div className="absolute top-3 left-3 px-2 py-0.5 rounded bg-black/70 backdrop-blur-md border border-white/20 font-mono text-[10px] text-white opacity-80 group-hover:opacity-100 transition-opacity duration-300">
                        {idx < 9 ? `0${idx + 1}` : idx + 1}
                      </div>

                      {/* Desktop Hover Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent p-4 sm:p-5 flex flex-col justify-end opacity-90 sm:opacity-0 group-hover:opacity-100 transition-all duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)]">
                        <div className="font-mono text-[10px] text-white/60 uppercase tracking-wider mb-1">
                          {item.category}
                        </div>
                        <h3 className="font-['Inter_Tight'] font-medium text-sm sm:text-base text-white tracking-tight leading-snug">
                          {item.title}
                        </h3>
                        <div className="font-mono text-[10px] text-white/50 mt-1 line-clamp-1">
                          {item.tags}
                        </div>
                        <div className="mt-3 flex items-center gap-1.5 text-xs text-white font-mono font-bold group-hover:translate-x-1 transition-transform duration-200">
                          <span>Inspect Model</span>
                          <ArrowRight size={12} />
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
            aria-label="View Full Portfolio"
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
            className="fixed top-28 md:top-36 left-6 md:left-10 z-20 pointer-events-none max-w-[240px] sm:max-w-[280px] anim-stagger"
            style={{ mixBlendMode: 'exclusion', animationDelay: '0.18s' }}
          >
            <p className="font-['Inter_Tight'] font-medium text-xs text-white leading-[140%] tracking-[-0.04em] opacity-90">
              I turn raw data into decisions — building ML models, exploring datasets, and telling stories with code. Currently a B.Tech CSE (Data Science) student.
            </p>
          </div>

          {/* ══════════════════════════════════════════
              1D. HEADER NAVIGATION (TOP RIGHT)
              ══════════════════════════════════════════ */}
          <div
            className="fixed top-6 right-6 md:top-8 md:right-10 z-20 flex items-center gap-6 font-['Inter_Tight'] font-medium text-xs text-white anim-stagger"
            style={{ mixBlendMode: 'exclusion', animationDelay: '0.36s' }}
          >
            {/* ABOUT LINK */}
            <a
              href="#full-portfolio"
              onClick={(e) => {
                e.preventDefault();
                const el = document.getElementById('about');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="hidden md:inline-block pointer-events-auto hover:opacity-70 transition-opacity tracking-wider cursor-pointer"
            >
              ABOUT
            </a>

            {/* RESUME LINK */}
            <a
              href={contactInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pointer-events-auto flex items-center gap-2 hover:opacity-70 transition-opacity tracking-wider cursor-pointer"
            >
              {/* Hamburger / Menu icon */}
              <svg viewBox="0 0 16 12" className="w-3.5 h-3 fill-white">
                <rect y="0" width="16" height="1.8" />
                <rect y="5" width="16" height="1.8" />
                <rect y="10" width="16" height="1.8" />
              </svg>
              <span>[ RESUME ]</span>
            </a>
          </div>

          {/* ══════════════════════════════════════════
              1E. PRODUCT INFO (STUDENT IDENTITY PANEL)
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
