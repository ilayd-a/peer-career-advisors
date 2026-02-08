/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx,js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Design system: deep dark #09090b, primary cyan-400, secondary purple-500, alerts rose-500
        bg: { app: '#09090b' },
        primary: {
          50: '#ecfeff',
          100: '#cffafe',
          200: '#a5f3fc',
          300: '#67e8f9',
          400: '#22d3ee', // primary actions
          500: '#06b6d4',
          600: '#0891b2',
          700: '#0e7490',
        },
        surface: {
          50: '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1e293b',
          900: '#0f172a',
          950: '#09090b',
        },
      },
      fontFamily: {
        sans: ['Inter', 'Geist Sans', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        tight: '-0.025em',
        'tight-heading': '-0.03em',
      },
      borderRadius: {
        card: '0.75rem',
        xl: '0.75rem',
        pill: '9999px',
      },
      boxShadow: {
        'glow-cyan': '0 0 60px -15px rgba(34, 211, 238, 0.25)',
        'glow-purple': '0 0 60px -15px rgba(168, 85, 247, 0.25)',
      },
      backgroundImage: {
        'glow-cyan': 'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(34, 211, 238, 0.15), transparent)',
        'glow-purple': 'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(168, 85, 247, 0.12), transparent)',
      },
      keyframes: {
        'border-beam': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        'border-beam': 'border-beam 5s linear infinite',
      },
    },
  },
  plugins: [],
}
