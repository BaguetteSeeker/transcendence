import type { Config } from 'tailwindcss';

/**
 * Design tokens - "Custom design system" module.
 * Every component in src/components/ui uses ONLY these tokens:
 * do not hardcode hex colors in components.
 */
const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Primary: actions, links, focus rings
        brand: {
          50: '#eef4ff',
          100: '#dbe6fe',
          200: '#bfd3fe',
          300: '#93b4fd',
          400: '#608cfa',
          500: '#3b66f5',
          600: '#2549ea',
          700: '#1d37d7',
          800: '#1e2fae',
          900: '#1e2d89',
        },
        // Accent: prices, highlights, promotions
        accent: {
          50: '#fff8eb',
          100: '#feeac7',
          300: '#fdc04a',
          500: '#f59e0b',
          700: '#b45309',
        },
        success: { 50: '#ecfdf3', 500: '#16a34a', 700: '#15803d' },
        warning: { 50: '#fffbeb', 500: '#d97706', 700: '#b45309' },
        danger: { 50: '#fef2f2', 500: '#dc2626', 700: '#b91c1c' },
        // Neutrals: text, borders, backgrounds
        ink: {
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
        },
      },
      fontFamily: {
        sans: [
          'Inter',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'Roboto',
          'Helvetica Neue',
          'Arial',
          'sans-serif',
        ],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
      },
      fontSize: {
        // [size, line-height] - typographic scale
        caption: ['0.75rem', '1rem'],
        body: ['0.9375rem', '1.5rem'],
        lead: ['1.125rem', '1.75rem'],
        h3: ['1.25rem', '1.75rem'],
        h2: ['1.5rem', '2rem'],
        h1: ['2.25rem', '2.5rem'],
        display: ['3rem', '1.1'],
      },
      borderRadius: {
        control: '0.5rem', // buttons, inputs
        card: '0.875rem',
      },
      boxShadow: {
        card: '0 1px 2px rgb(15 23 42 / 0.06), 0 1px 3px rgb(15 23 42 / 0.1)',
        overlay: '0 20px 25px -5px rgb(15 23 42 / 0.15), 0 8px 10px -6px rgb(15 23 42 / 0.1)',
      },
      keyframes: {
        shimmer: { '100%': { transform: 'translateX(100%)' } },
      },
    },
  },
  plugins: [],
};

export default config;
