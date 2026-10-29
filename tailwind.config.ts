import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { paper: "#E7D8C4", ink: "#252522", brick: "#D95D39", olive: "#D5D96C", forest: "#344E41", plum: "#684B73", rust: "#A33A1A" },
    fontFamily: { display: ["var(--font-display)", "Impact", "sans-serif"], sans: ["var(--font-body)", "system-ui", "sans-serif"], mono: ["var(--font-mono)", "monospace"] },
  } },
  plugins: [],
} satisfies Config;
