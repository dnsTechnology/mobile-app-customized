/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}", // Include expo-router screens
    "./components/**/*.{js,jsx,ts,tsx}",
    "./styles/**/*.{css}", // include global.css if used,
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
