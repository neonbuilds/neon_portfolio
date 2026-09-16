/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        base: { 900: 'rgb(var(--surface-deep) / <alpha-value>)', 800: 'rgb(var(--paper) / <alpha-value>)', 700: 'rgb(var(--surface) / <alpha-value>)', 600: 'rgb(var(--line) / <alpha-value>)' },
        accent: { 300: 'rgb(var(--accent-hover) / <alpha-value>)', 400: 'rgb(var(--accent) / <alpha-value>)', 500: 'rgb(var(--accent) / <alpha-value>)', 600: 'rgb(var(--accent) / <alpha-value>)' },
        text: { primary: 'rgb(var(--ink) / <alpha-value>)', muted: 'rgb(var(--muted) / <alpha-value>)', subtle: 'rgb(var(--muted) / <alpha-value>)' },
      },
      fontFamily: {
        serif: ['"Space Grotesk"', 'Arial', 'sans-serif'],
        sans: ['Manrope', 'Arial', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
};
