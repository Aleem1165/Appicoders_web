/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
       colors:{
        red:'#E01923',
        disableRed:'#EF8C91',
        grey:'#262835'
      }
    },
  },
  plugins: [],
}

