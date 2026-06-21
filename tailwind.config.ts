import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-geist-sans)", "Inter", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "JetBrains Mono", "monospace"],
      },
      colors: {
        bg: {
          DEFAULT: "#080b12",
          2: "#0d1117",
          3: "#131720",
        },
        accent: {
          DEFAULT: "#6366f1",
          2: "#818cf8",
          glow: "rgba(99,102,241,0.25)",
        },
        teal: {
          DEFAULT: "#2dd4bf",
          glow: "rgba(45,212,191,0.2)",
        },
      },
      animation: {
        "spin-slow": "spin 8s linear infinite",
        float: "float 6s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
