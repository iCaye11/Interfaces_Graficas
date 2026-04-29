/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        crema: "#f5f1e8",
        cremaClaro: "#fdfbf5",
        bosque: "#2d3a2e",
        bosqueClaro: "#3d4a3e",
        hoja: "#4a6340",
        salvia: "#c5d8a4",
        coral: "#c17a5a",
        coralOscuro: "#a04e3c",
        texto: "#5a6b5c",
      },
      fontFamily: {
        serif: ['"Fraunces"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
