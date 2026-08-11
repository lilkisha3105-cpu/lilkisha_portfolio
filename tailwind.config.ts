import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#050505", // primary background
        paper: "#FFFFFF", // primary foreground
        smoke: "#8A8A8A", // secondary / muted
        line: "#1A1A1A", // hairline borders on black
        "line-light": "#E5E5E5", // hairline borders on white
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
        mono: ["var(--font-mono)"],
      },
      fontSize: {
        "hero-fluid": "clamp(3.5rem, 12vw, 11rem)",
        "section-fluid": "clamp(2.25rem, 6vw, 5rem)",
      },
      letterSpacing: {
        widest2: "0.35em",
      },
      maxWidth: {
        content: "1600px",
      },
      transitionTimingFunction: {
        cinematic: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      screens: {
        xs: "420px",
      },
    },
  },
  plugins: [],
};

export default config;
