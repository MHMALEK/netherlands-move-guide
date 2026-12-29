/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // One meaning per colour; the values are in src/index.css. `sign`: links and buttons. `head`: header and footer.
        // `due`: the main button and official deadlines. `done`: finished. Red (Tailwind's own): too late, or urgent.
        sign: { DEFAULT: 'var(--sign)', dark: 'var(--sign-dark)', tint: 'var(--sign-tint)' },
        head: 'var(--head)',
        due: { DEFAULT: 'var(--due)', dark: 'var(--due-dark)', tint: 'var(--due-tint)' },
        done: 'var(--done)',
        paper: 'var(--paper)',
        line: 'var(--line)',
        accent: {
          DEFAULT: '#4B5563', // subtle gray-600 for accents
          light: '#6B7280', // gray-500
          dark: '#374151', // gray-700
        },
      },
    },
  },
  plugins: [],
}

