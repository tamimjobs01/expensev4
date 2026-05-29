/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        amberBrand: '#F59E0B',
        tealBrand: '#0D9488',
      }
    },
  },
  plugins: [],
}
