/** @type {import('tailwindcss').Config} */
export default {
  // CRITICAL: This is where you tell Tailwind where your code is
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", 
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}