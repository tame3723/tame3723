import React, { useEffect, Suspense, lazy } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { ProjectDetail } from './pages/ProjectDetail';
import { ScrollProgress } from './components/ScrollProgress';
import { ToastProvider } from './components/Toast';
import { BackToTop } from './components/BackToTop';

// Deferred lazy-load of Three.js particle canvas to keep initial bundle ultra-fast
const ParticleField = lazy(() =>
  import('./components/ParticleField').then((m) => ({ default: m.ParticleField }))
);

const ScrollToTop: React.FC = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
    } else {
      setTimeout(() => {
        const id = hash.replace('#', '');
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  }, [pathname, hash]);

  return null;
};

export const App: React.FC = () => {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    const rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <ToastProvider>
      <HashRouter>
        <ScrollToTop />
        <ScrollProgress />

        {/* Global Three.js / React Three Fiber Computational Universe (Lazy Loaded) */}
        <Suspense fallback={null}>
          <ParticleField />
        </Suspense>

        <div className="flex flex-col min-h-screen bg-surface-deep text-content-primary font-sans relative">
          <Navbar />

          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/project/:id" element={<ProjectDetail />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </main>

          <Footer />
          <BackToTop />
        </div>
      </HashRouter>
    </ToastProvider>
  );
};
