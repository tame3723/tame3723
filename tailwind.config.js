/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        surface: {
          deep: '#08080A',
          DEFAULT: '#111114',
          elevated: '#1A1A1F',
        },
        line: {
          DEFAULT: '#1E1E24',
          hover: '#2A2A32',
          strong: '#3A3A44',
        },
        content: {
          primary: '#EDEDEF',
          secondary: '#8A8A96',
          muted: '#55555F',
          faint: '#3A3A42',
        },
        cyan: {
          DEFAULT: '#06B6D4',
          dim: 'rgba(6, 182, 212, 0.12)',
          glow: 'rgba(6, 182, 212, 0.25)',
        },
      },
      fontFamily: {
        'inter-tight': ['"Inter Tight"', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'Menlo', 'monospace'],
      },
      fontSize: {
        'display': 'clamp(3.5rem, 8vw, 8rem)',
        'heading': 'clamp(2rem, 4vw, 3.5rem)',
        'subheading': 'clamp(1.25rem, 2.5vw, 1.75rem)',
      },
      animation: {
        'pulse-slow': 'pulse 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
