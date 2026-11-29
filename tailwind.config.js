/** @type {import('tailwindcss').Config} */
// Every colour, face and spacing step points at src/styles/tokens.css (Hallmark Specimen).
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: { DEFAULT: 'var(--color-paper)', 2: 'var(--color-paper-2)', 3: 'var(--color-paper-3)' },
        ink: { DEFAULT: 'var(--color-ink)', 2: 'var(--color-ink-2)' },
        muted: 'var(--color-muted)',
        rule: { DEFAULT: 'var(--color-rule)', 2: 'var(--color-rule-2)' },
        signal: 'var(--color-accent)',
        // Old names kept so the unmounted components (LoadingScreen, CustomCursor, LogoLoop) still compile on the new palette.
        background: 'var(--color-paper)',
        primary: 'var(--color-accent)',
        accent: 'var(--color-accent)',
      },
      fontFamily: {
        display: 'var(--font-display)',
        sans: 'var(--font-body)',
        mono: 'var(--font-outlier)',
      },
      spacing: {
        '3xs': 'var(--space-3xs)',
        '2xs': 'var(--space-2xs)',
        xs: 'var(--space-xs)',
        sm: 'var(--space-sm)',
        md: 'var(--space-md)',
        lg: 'var(--space-lg)',
        xl: 'var(--space-xl)',
        '2xl': 'var(--space-2xl)',
        '3xl': 'var(--space-3xl)',
      },
    },
  },
  plugins: [],
};
