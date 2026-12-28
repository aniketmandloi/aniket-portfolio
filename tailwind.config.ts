import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ground: "rgb(var(--ground) / <alpha-value>)",
        surface: "rgb(var(--surface) / <alpha-value>)",
        ink: "rgb(var(--ink) / <alpha-value>)",
        muted: "rgb(var(--muted) / <alpha-value>)",
        line: "rgb(var(--line) / <alpha-value>)",
        glass: "rgb(var(--glass) / <alpha-value>)",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      fontSize: {
        name: ["clamp(4.5rem, 31vw, 10rem)", { lineHeight: "0.84" }],
        "name-wide": ["clamp(7.5rem, 15.5vw, 14rem)", { lineHeight: "0.84" }],
        section: ["clamp(2.75rem, 6vw, 4.5rem)", { lineHeight: "0.95" }],
      },
    },
  },
  plugins: [],
};

export default config;
