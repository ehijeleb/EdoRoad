/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        edo: {
          green: '#006B3F',
          gold: '#FFC107',
          dark: '#003D24',
        },
      },
    },
  },
  plugins: [],
}
