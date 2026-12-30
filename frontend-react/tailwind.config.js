/** @type {import('tailwindcss').Config} */
export default {
  // Enable manual Night (black) / Light (white) toggle using the "dark" class
  darkMode: 'class',

  // Tell Tailwind which files to scan for class names
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],

  theme: {
    extend: {},
  },
  plugins: [],
};