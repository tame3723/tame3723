import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const bars = [42, 68, 36, 79, 58, 92, 64, 48, 73, 55, 86, 62];

export const DataSignal: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [cursor, setCursor] = useState({ x: 50, y: 42 });

  useEffect(() => {
    const element = containerRef.current;
    if (!element || reduceMotion) return;

    const handlePointer = (event: PointerEvent) => {
      const bounds = element.getBoundingClientRect();
      setCursor({
        x: ((event.clientX - bounds.left) / bounds.width) * 100,
        y: ((event.clientY - bounds.top) / bounds.height) * 100,
      });
    };

    element.addEventListener('pointermove', handlePointer);
    return () => element.removeEventListener('pointermove', handlePointer);
  }, [reduceMotion]);

  return (
    <div ref={containerRef} className="signal-field" aria-label="Animated visualization representing data analysis">
      <div className="signal-grid" />
      <motion.div
        className="signal-glow"
        animate={{ left: `${cursor.x}%`, top: `${cursor.y}%` }}
        transition={{ type: 'spring', stiffness: 90, damping: 22 }}
      />

      <div className="signal-meta signal-meta-top">
        <span>ANALYSIS / 01</span>
        <span>1.34M+ JOB POSTINGS</span>
      </div>

      <div className="signal-bars" aria-hidden="true">
        {bars.map((height, index) => (
          <motion.span
            key={`${height}-${index}`}
            initial={reduceMotion ? false : { scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 0.75, delay: 0.5 + index * 0.045, ease: [0.22, 1, 0.36, 1] }}
            style={{ height: `${height}%` }}
          />
        ))}
      </div>

      <motion.div
        className="signal-orbit"
        animate={reduceMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
        aria-hidden="true"
      >
        <span />
      </motion.div>

      <div className="signal-core">
        <span className="signal-core-value">38.2K</span>
        <span className="signal-core-label">CS roles identified</span>
      </div>

      <div className="signal-meta signal-meta-bottom">
        <span>PYTHON</span>
        <span>SQL</span>
        <span>NLP</span>
        <span>EDA</span>
      </div>
    </div>
  );
};
