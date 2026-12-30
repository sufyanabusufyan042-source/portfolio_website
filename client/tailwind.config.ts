import type { Config } from "tailwindcss";
const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}"],
  theme: { extend: { colors: { bg: "var(--bg)", surf: "var(--surf)", ink: "var(--ink)", mute: "var(--mute)", line: "var(--line)", acc: "var(--acc)", acc2: "var(--acc2)", onacc: "var(--onacc)" },
    fontFamily: { display: ["var(--font-display)", "Georgia", "serif"], sans: ["var(--font-body)", "system-ui", "sans-serif"] } } },
  plugins: [],
};
export default config;
