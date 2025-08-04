/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {fontFamily: {
      sans: ['Satoshi', 'sans-serif'], // override default
      lusion: ['Satoshi', 'sans-serif'], // custom alias
    },},
  },
  plugins: [require("@tailwindcss/typography")],
};
