/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        flyerDark: "#2B2B2B",
        flyerGreen: "#00B050",
        flyerRed: "#E31C52",
      },
    },
  },
  plugins: [],
};

