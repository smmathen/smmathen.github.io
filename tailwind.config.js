/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        broadcast: {
          bg: "#CBBFB0",
          card: "#DACFC2",
          crimson: "#74351C",
          ink: "#30251D",
          slate: "#51433A",
          body: "#43372E",
          amber: "#65471F",
        },
      },
      fontFamily: {
        headline: ['"Geist Serif"', '"Times New Roman"', "Times", "serif"],
        body: ['"Geist Serif"', '"Times New Roman"', "Times", "serif"],
        mono: ['"Geist Serif"', '"Times New Roman"', "Times", "serif"],
      },
      animation: {
        "pulse-live": "pulse-live 4s ease-in-out infinite",
        ticker: "ticker-scroll 90s linear infinite",
      },
      keyframes: {
        "pulse-live": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.35" },
        },
        "ticker-scroll": {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};
