/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          violet: '#8B2CF5',
          deep: '#5B19C9',
          electric: '#A855F7',
          lavender: '#C98AFF',
          'soft-lavender': '#E8D5FF',
          'warm-white': '#FAF8FF',
          black: '#090511',
          'dark-surface': '#140D20',
          lime: '#D7FF00',
        },
        surface: {
          base: 'var(--bg-base)',
          subtle: 'var(--bg-subtle)',
          elevated: 'var(--bg-elevated)',
          floating: 'var(--bg-floating)',
          glass: 'var(--bg-glass)',
          dark: '#090511',
          'dark-elevated': '#140D20',
        },
        content: {
          primary: 'var(--text-primary)',
          secondary: 'var(--text-secondary)',
          muted: 'var(--text-muted)',
        },
        line: {
          subtle: 'var(--border-subtle)',
          strong: 'var(--border-strong)',
          focus: '#8B2CF5',
        },
        status: {
          success: '#16A34A',
          warning: '#D97706',
          error: '#DC2626',
          info: '#2563EB',
        },
      },
      fontFamily: {
        display: ['Manrope', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      borderRadius: {
        control: '8px',
        input: '10px',
        card: '14px',
        panel: '20px',
        hero: '24px',
      },
      spacing: {
        'gutter': '24px',
        'section': '96px',
        'card-p': '24px',
        'sidebar': '260px',
        'sidebar-collapsed': '76px',
      },
      boxShadow: {
        'subtle': '0 1px 2px rgba(9, 5, 17, 0.04)',
        'card': '0 4px 16px -2px rgba(9, 5, 17, 0.05), 0 1px 3px rgba(9, 5, 17, 0.03)',
        'elevated': '0 12px 32px -4px rgba(9, 5, 17, 0.08), 0 2px 6px rgba(9, 5, 17, 0.04)',
        'floating': '0 24px 48px -8px rgba(9, 5, 17, 0.14), 0 4px 12px rgba(9, 5, 17, 0.06)',
        'violet-glow': '0 0 36px -6px rgba(139, 44, 245, 0.35)',
        'lime-glow': '0 0 24px -6px rgba(215, 255, 0, 0.4)',
      },
      keyframes: {
        'pulse-soft': {
          '0%, 100%': { opacity: '0.55' },
          '50%': { opacity: '1' },
        },
        'float-gentle': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
      },
      animation: {
        'pulse-soft': 'pulse-soft 3s ease-in-out infinite',
        'float-gentle': 'float-gentle 5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
