import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#081E3A",
          deep: "#061428",
          mid: "#123056",
          soft: "#1C4068",
        },
        charcoal: "#171717",
        bronze: {
          DEFAULT: "#8B6F47",
          deep: "#6A5232",
          light: "#C6A36A",
        },
        ivory: {
          DEFAULT: "#F6F4ED",
          pure: "#FBF9F4",
        },
        stone: "#A7A19A",
        steel: "#8E9AA6",
        muted: "#5E5952",
        danger: "#8C3A32",
      },
      fontFamily: {
        sans: ["var(--font-vazir)", "Tahoma", "sans-serif"],
        display: ["var(--font-display)", "var(--font-vazir)", "serif"],
      },
      boxShadow: {
        lift: "0 24px 50px -28px rgba(8, 30, 58, 0.45)",
      },
      maxWidth: {
        page: "1160px",
      },
    },
  },
  plugins: [],
};

export default config;
