import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#FAFAF7",
        ink: "#1C1C1A",
        blueprint: "#2B4C7E",
        "blueprint-dim": "#5D7CA6",
        stamp: "#B33A3A",
        line: "#D8D6CE",
        chip: "#EDEBE2",
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
      backgroundImage: {
        blueprint:
          "linear-gradient(to right, #E4E2D8 1px, transparent 1px), linear-gradient(to bottom, #E4E2D8 1px, transparent 1px)",
      },
      backgroundSize: {
        grid: "28px 28px",
      },
    },
  },
  plugins: [],
};

export default config;
