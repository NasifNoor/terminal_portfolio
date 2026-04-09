import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './lib/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        term: {
          bg: 'hsl(var(--color-terminal-bg) / <alpha-value>)',
          fg: 'hsl(var(--color-terminal-fg) / <alpha-value>)',
          border: 'hsl(var(--color-terminal-border) / <alpha-value>)',
          accent: 'hsl(var(--color-accent) / <alpha-value>)',
          success: '#4ade80',
          error: '#f87171',
          warning: '#facc15',
        },
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        xs: ['12px', { lineHeight: '16px' }],
        sm: ['13px', { lineHeight: '18px' }],
        base: ['14px', { lineHeight: '20px' }],
        lg: ['16px', { lineHeight: '24px' }],
        xl: ['18px', { lineHeight: '28px' }],
      },
      spacing: {
        px: '1px',
        '0.5': '4px',
        1: '8px',
        2: '16px',
        3: '24px',
        4: '32px',
        5: '40px',
        6: '48px',
      },
      opacity: {
        disabled: '0.5',
        hover: '0.8',
      },
      zIndex: {
        base: '1',
        sidebar: '10',
        'command-palette': '20',
        tooltip: '30',
      },
      animation: {
        'pulse-soft': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
};

export default config;
