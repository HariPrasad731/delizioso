/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#FF8A00",
        greenBg: "#4CD07D",   
        darkText: "#2A1A0C",
      },
    },
  },
  plugins: [],
};
