/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          900: '#0a0b10',
          800: '#141620',
          700: '#1c1f2e',
        },
        accent: {
          green: '#00ff88',
          red: '#ff3366',
          blue: '#3399ff',
        }
      },
    },
  },
  plugins: [],
}
