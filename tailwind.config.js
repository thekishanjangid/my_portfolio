/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        neon: {
          black: "#030303",
          cyan: "#00F5FF",
          purple: "#7000FF",
        }
      },
    },
  },
  plugins: [],
}
