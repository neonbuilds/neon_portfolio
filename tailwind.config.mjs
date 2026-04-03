/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        base: { 900: '#0d1017', 800: '#111318', 700: '#151920', 600: '#1e2330' },
        accent: { 400: '#60a5fa', 500: '#3b82f6', 600: '#2563eb' },
        text: { primary: '#e8e8e8', muted: '#888888', subtle: '#555555' },
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['Source Sans 3', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
};
