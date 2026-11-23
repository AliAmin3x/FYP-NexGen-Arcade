/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["\"Big Shoulders Display\"", "Impact", "sans-serif"],
        sans: ["\"Manrope Variable\"", "system-ui", "sans-serif"],
      },
      colors: {
        ink: {
          950: "#09090c",
          900: "#0e0e12",
          850: "#131318",
          800: "#1a1a21",
          700: "#24242d",
          600: "#33333e",
        },
        sunset: { DEFAULT: "#ec4464", orange: "#eca044" },
        rhino: { DEFAULT: "#3d466a", light: "#5b6694" },
        haze: { DEFAULT: "#ecebf7", dark: "#d9d6ee" },
        mint: "#4ade80",
      },
      backgroundImage: {
        sunset: "linear-gradient(100deg, #ec4464 0%, #eca044 100%)",
      },
      boxShadow: {
        sunset: "0 10px 40px -10px rgba(236, 68, 100, 0.55)",
      },
    },
  },
  plugins: [],
};
