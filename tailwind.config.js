/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        white: 'rgb(var(--fg) / <alpha-value>)', secondary: 'rgb(var(--surface) / <alpha-value>)', neutral: { 200: 'var(--n200)', 400: 'var(--n400)', 700: 'var(--n700)', 800: 'var(--n800)' }, gray: { 300: 'var(--n200)', 400: 'var(--n400)', 700: 'var(--n700)', 800: 'var(--n800)' },
        primary: 'var(--primary)',
        accent: {
          blue: 'var(--accent-blue)',
          cyan: 'var(--accent-cyan)',
          purple: 'var(--accent-purple)',
        },
      },
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
      },
      maxWidth: {
        'container': '1400px',
      },
      boxShadow: {
        'glow': 'none',
        'glow-lg': 'none',
        'glass': '0 8px 32px rgba(0, 0, 0, 0.3)',
      },
    },
  },
  plugins: [],
}