/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'grift-blue': '#0A66C2',
        'grift-dark': '#1a1a1a',
      }
    },
  },
  plugins: [],
}
