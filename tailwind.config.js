/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy:     '#1A2B6B',
        izblue:   '#1565C0',
        izgreen:  '#1B8A4E',
        dark:     '#0A0F1E',
        offwhite: '#F5F7FF',
        steel:    '#8896B3',
        mint:     '#E8F4F0',
      },
      fontFamily: {
        display: ['Plus Jakarta Sans', 'sans-serif'],
        body:    ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}