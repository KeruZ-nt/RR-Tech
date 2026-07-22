/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        rr: {
          gold: '#C9A84C',
          'gold-light': '#E8C97A',
          silver: '#A8B4C0',
          'silver-light': '#D0D8E0',
          navy: '#0B3C5D',
          'navy-dark': '#07283D',
          black: '#0A0A0A',
          white: '#ffffff',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Orbitron', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
