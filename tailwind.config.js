/** @type {import('tailwindcss').Config} */
const token = (name) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Graphite + violet design system (values in src/index.css so the light theme can swap them)
        bg: token('bg'), //               #0E0F13  page
        'bg-alt': token('bg-alt'), //     #15171D  alternating sections
        surface: token('surface'), //     #1B1E26  cards
        'surface-2': token('surface-2'), // raised elements inside cards
        line: token('line'), //           borders — always used at low opacity
        ink: token('ink'), //             #F2F2F0  headings / primary text
        muted: token('muted'), //         #9B9DA6  secondary text
        subtle: token('subtle'), //       #62656F  labels / meta
        violet: {
          DEFAULT: '#8B5CF6', // the only accent: clickable or "you are here"
          hover: '#7C4DEB',
          soft: '#A78BFA',
        },
        success: '#34D399', // availability dot + form success only
      },
      fontFamily: {
        sans: ['"Geist Variable"', 'Geist', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Geist Variable"', 'Geist', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"Geist Mono Variable"', '"Geist Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      maxWidth: {
        site: '72rem',
      },
      boxShadow: {
        // Used only for floating layers (nav when scrolled, modal, menus)
        float: '0 16px 40px -16px rgb(0 0 0 / 0.6)',
      },
      keyframes: {
        'pulse-dot': {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.35', transform: 'scale(1.8)' },
        },
      },
      animation: {
        'pulse-dot': 'pulse-dot 2.2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
