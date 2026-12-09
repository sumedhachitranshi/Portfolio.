/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#06101E",
          900: "#0A192F", // Primary Deep Navy background
          800: "#112240", // Elevated card & modal surface
          700: "#1D3557", // Subtle borders
        },
        accent: {
          DEFAULT: "#F59E0B", // Warm Amber (or '#FF6B6B' for Coral)
          hover: "#D97706",   // Darker Amber (or '#FA5252' for Coral)
        },
      },
    },
  },
  plugins: [],
};