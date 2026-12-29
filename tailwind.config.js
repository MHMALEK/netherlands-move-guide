/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // The one accent: links, buttons, ticks and where you are.
        sign: { DEFAULT: '#0A4DA2', dark: '#083C80', tint: '#E9F0FA' },
        paper: '#F6F7F9',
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

