/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#140B0D',
        crimson: '#C3012A',
        crimsondeep: '#8E011E',
        burgundy: '#280D13',
        gold: '#FFC740',
        golddeep: '#D49514',
        ivory: '#FAF7F2',
        linen: '#F2ECE2',
        parchment: '#E4DACE',
        slateink: '#564C4E',
        ink: '#1A1214',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
