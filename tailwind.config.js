/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: 'rgb(var(--primary) / <alpha-value>)',
        'primary-dark': 'rgb(var(--primary-dark) / <alpha-value>)',
        'primary-slate': 'rgb(var(--primary-slate) / <alpha-value>)',
        accent: 'rgb(var(--accent) / <alpha-value>)',
        'accent-light': 'rgb(var(--accent-light) / <alpha-value>)',
        'accent-dark': 'rgb(var(--accent-dark) / <alpha-value>)',
        neutral: 'rgb(var(--neutral) / <alpha-value>)',
        'neutral-dim': 'rgb(var(--neutral-dim) / <alpha-value>)',
        silver: 'rgb(var(--silver) / <alpha-value>)',
        ink: 'rgb(var(--ink) / <alpha-value>)',
      },
      fontFamily: {
        heading: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['Lato', 'Inter', 'sans-serif'],
      },
      fontSize: {
        xs:   ['0.75rem',  { lineHeight: '1.5' }],
        sm:   ['0.875rem', { lineHeight: '1.6' }],
        base: ['1rem',     { lineHeight: '1.6' }],
        lg:   ['1.125rem', { lineHeight: '1.55' }],
        xl:   ['1.25rem',  { lineHeight: '1.5' }],
        '2xl':['1.5rem',   { lineHeight: '1.4' }],
        '3xl':['1.875rem', { lineHeight: '1.3' }],
        '4xl':['2.5rem',   { lineHeight: '1.15' }],
        '5xl':['3.5rem',   { lineHeight: '1.1' }],
        '6xl':['4.75rem',  { lineHeight: '1.05' }],
      },
      spacing: {
        'section-gap':    '5rem',
        'section-gap-lg': '7rem',
        'card-pad':       '1.5rem',
      },
      boxShadow: {
        card:     '0 1px 2px rgba(0,0,0,0.06), 0 2px 6px rgba(0,0,0,0.04)',
        'card-lg':'0 2px 4px rgba(0,0,0,0.08), 0 8px 24px rgba(0,0,0,0.08)',
        floating: '0 4px 8px rgba(0,0,0,0.08), 0 16px 48px rgba(0,0,0,0.12)',
      },
      transitionTimingFunction: {
        'premium-out': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
};
