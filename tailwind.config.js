/** Hytham Studios design tokens. Source: ../brand/tokens/tailwind.hytham.js */
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    screens: { sm: '640px', md: '768px', lg: '1024px', xl: '1280px', '2xl': '1440px' },
    extend: {
      colors: {
        lime: { DEFAULT: '#C6F432', deep: '#9BCB14', soft: '#E4FF8C' },
        // Theme-aware: 'ink' is the page surface and 'white' the main text colour.
        // They swap in light mode (html.light), see src/styles/index.css.
        ink: {
          DEFAULT: 'rgb(var(--c-bg) / <alpha-value>)',
          12: 'rgb(var(--c-bg-2) / <alpha-value>)',
          '1a': 'rgb(var(--c-bg-3) / <alpha-value>)',
          24: 'rgb(var(--c-bg-4) / <alpha-value>)',
        },
        white: 'rgb(var(--c-fg) / <alpha-value>)',
        // Fixed colours that never swap: text on lime, text and scrims on photos.
        night: '#0B0B0C',
        snow: '#FFFFFF',
        grey: { '3a': '#3A3A3E', '6e': '#6E6E73', a1: '#A1A1A6' },
        paper: '#F4F4F1',
      },
      fontFamily: {
        display: ['"Inter Variable"', 'Inter', '"Helvetica Neue"', 'Arial', 'sans-serif'],
        sans: ['"Inter Variable"', 'Inter', '"Helvetica Neue"', 'Arial', 'sans-serif'],
        mono: ['"JetBrains Mono Variable"', '"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      borderRadius: { sm: '10px', panel: '16px', badge: '24px', card: '28px', pill: '999px' },
      maxWidth: { container: '1340px' },
      transitionTimingFunction: {
        expo: 'cubic-bezier(.19,1,.22,1)',
        out: 'cubic-bezier(.33,1,.68,1)',
        back: 'cubic-bezier(.34,1.4,.64,1)',
      },
      keyframes: {
        marquee: { to: { transform: 'translateX(-50%)' } },
        pulseRing: { '0%': { transform: 'scale(1)', opacity: '.6' }, '100%': { transform: 'scale(1.9)', opacity: '0' } },
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
        beam: { '0%,100%': { opacity: '.75' }, '50%': { opacity: '1' } },
        spinSlow: { to: { transform: 'rotate(360deg)' } },
      },
      animation: {
        marquee: 'marquee 40s linear infinite',
        pulseRing: 'pulseRing 2s cubic-bezier(.33,1,.68,1) infinite',
        float: 'float 6s ease-in-out infinite',
        beam: 'beam 6s ease-in-out infinite',
        spinSlow: 'spinSlow 60s linear infinite',
      },
    },
  },
  plugins: [],
};
