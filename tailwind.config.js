/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Values live in src/index.css, one set per theme.
        broadcast: {
          bg: "rgb(var(--bg) / <alpha-value>)",
          card: "rgb(var(--card) / <alpha-value>)",
          crimson: "rgb(var(--crimson) / <alpha-value>)",
          ink: "rgb(var(--ink) / <alpha-value>)",
          slate: "rgb(var(--slate) / <alpha-value>)",
          body: "rgb(var(--body) / <alpha-value>)",
          amber: "rgb(var(--amber) / <alpha-value>)",
          tile: "rgb(var(--tile) / <alpha-value>)",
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
