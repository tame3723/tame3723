import React from 'react';

export const SignalGraphic: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`relative select-none font-mono text-[11px] text-zinc-500 ${className}`}>
      <svg
        viewBox="0 0 440 280"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto text-zinc-700"
      >
        {/* Subtle background grid */}
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#1F1F23" strokeWidth="0.75" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />

        {/* Primary Data / Signal Line */}
        <path
          d="M 30 160 L 110 160 L 160 80 L 220 80 L 270 190 L 340 190 L 380 130 L 420 130"
          stroke="#3F3F46"
          strokeWidth="1.5"
          fill="none"
        />

        {/* Secondary comparison line */}
        <path
          d="M 30 200 L 90 200 L 140 130 L 200 130 L 250 220 L 320 220 L 370 170 L 420 170"
          stroke="#27272A"
          strokeWidth="1"
          strokeDasharray="4 4"
          fill="none"
        />

        {/* Data Points */}
        {[
          { x: 30, y: 160, label: 'x₀: 0.12' },
          { x: 110, y: 160 },
          { x: 160, y: 80, label: 'λ_max: 0.94', active: true },
          { x: 220, y: 80 },
          { x: 270, y: 190 },
          { x: 340, y: 190, label: 'μ_eval: 8.72' },
          { x: 380, y: 130 },
          { x: 420, y: 130, label: '1.34M' },
        ].map((pt, idx) => (
          <g key={idx}>
            <circle
              cx={pt.x}
              cy={pt.y}
              r={pt.active ? 4 : 3}
              fill={pt.active ? '#10B981' : '#18181B'}
              stroke={pt.active ? '#10B981' : '#71717A'}
              strokeWidth={pt.active ? 2 : 1}
            />
            {pt.label && (
              <text
                x={pt.x}
                y={pt.y - 10}
                fill={pt.active ? '#10B981' : '#71717A'}
                fontSize="9"
                fontFamily="JetBrains Mono, monospace"
                textAnchor="middle"
              >
                {pt.label}
              </text>
            )}
          </g>
        ))}

        {/* Axis markers */}
        <text x="30" y="260" fill="#52525B" fontSize="9" fontFamily="JetBrains Mono">
          0.00
        </text>
        <text x="210" y="260" fill="#52525B" fontSize="9" fontFamily="JetBrains Mono">
          dim(X) = 7
        </text>
        <text x="390" y="260" fill="#52525B" fontSize="9" fontFamily="JetBrains Mono">
          t → ∞
        </text>
      </svg>
      
      <div className="flex items-center justify-between pt-2 border-t border-zinc-800 text-[10px] text-zinc-500">
        <span>SYSTEM COORDINATE</span>
        <span className="flex items-center gap-1.5 text-zinc-400">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          ACTIVE STREAM
        </span>
      </div>
    </div>
  );
};
