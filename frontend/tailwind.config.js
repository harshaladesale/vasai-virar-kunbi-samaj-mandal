
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#1565C0",
          dark: "#0D47A1",
          light: "#E3F2FD",
        },
        teal: {
          DEFAULT: "#009688",
          dark: "#00796B",
          light: "#E0F2F1",
        },
        heading: "#1E293B",
        body: "#64748B",
      },
      fontFamily: {
        sans: ["Arial", "sans-serif"],
      },
    },
  },
  plugins: [],
};
