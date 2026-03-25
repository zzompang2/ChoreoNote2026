/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        studio: {
          bg: "#0f0f11",
          panel: "#16161a",
          floor: "#1a1a2e",
          border: "#2a2a38",
        },
      },
      fontFamily: {
        mono: ['"DM Mono"', '"Space Mono"', "ui-monospace", "monospace"],
      },
      boxShadow: {
        glow: "0 0 12px rgba(255, 255, 255, 0.12)",
      },
    },
  },
  plugins: [],
};
