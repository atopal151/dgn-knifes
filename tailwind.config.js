/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#18130F',
        secondary: '#2A211B',
        accent: '#C08A4A',
        'accent-hover': '#D39D5C',
        warm: '#B89A75',
        cream: '#F3EEE4',
        card: '#FFFCF7',
        muted: '#5D4E3E',
      },
      fontFamily: {
        heading: ['"Playfair Display"', 'serif'],
        body: ['"Inter"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
