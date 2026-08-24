import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        charcoal: {
          DEFAULT: "#0b0c0d",
          light: "#151719",
          lighter: "#1f2225",
        },
        stone: {
          DEFAULT: "#8b8983",
        },
        brass: {
          DEFAULT: "#b6893f",
          light: "#d4ac6a",
          dark: "#8a672c",
        },
        marble: {
          DEFAULT: "#f4f2ec",
          dim: "#c9c6bd",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      backgroundImage: {
        "vein-gradient":
          "linear-gradient(135deg, rgba(182,137,63,0.08) 0%, rgba(11,12,13,0) 45%)",
      },
      letterSpacing: {
        widest2: "0.28em",
      },
    },
  },
  plugins: [],
};
export default config;
