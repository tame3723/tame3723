/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          DEFAULT: '#141210',
          deep: '#0E0C0B',
          raised: '#1D1A17',
        },
        sheet: {
          DEFAULT: '#F2EDE4',
          card: 'rgba(255, 255, 255, 0.72)',
          muted: '#E6DFD3',
        },
        saffron: {
          DEFAULT: '#E89238',
          bright: '#F2A649',
          deep: '#C45D16',
          tint: 'rgba(232, 146, 56, 0.12)',
          border: 'rgba(232, 146, 56, 0.38)',
        },
        lighttext: {
          DEFAULT: '#F5F2EB',
          muted: '#A8A29A',
          faint: '#757068',
        },
        darkink: {
          DEFAULT: '#191613',
          muted: '#57524B',
          faint: '#787269',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'Inter', '-apple-system', 'sans-serif'],
        sans: ['"DM Sans"', 'Inter', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'Menlo', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
