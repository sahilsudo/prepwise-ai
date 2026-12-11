/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],

  theme: {
    extend: {
      keyframes: {
        square: {
          "0%": {
            transform: "translateY(0)",
          },
          "100%": {
            transform: "translateY(-700px) rotate(600deg)",
          },
        },
      },

      animation: {
        square: "square 25s infinite linear",
      },
    },
  },

  plugins: [],
};