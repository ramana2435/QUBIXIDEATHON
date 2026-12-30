/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cosmic: {
          dark: '#0D061A',
          surface: '#170C2E',
          border: '#261447',
        },
        electric: {
          violet: '#7C3AED',
        },
        acid: {
          lime: '#C6F639',
        },
      },
    },
  },
  plugins: [],
}
