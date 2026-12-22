import type { Config } from "tailwindcss";

const withVar = (name: string) => `rgb(var(${name}) / <alpha-value>)`;

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        page: withVar("--c-bg"),
        surface: withVar("--c-surface"),
        elevated: withVar("--c-elevated"),
        ink: withVar("--c-ink"),
        muted: withVar("--c-muted"),
        line: withVar("--c-line"),
        accent: withVar("--c-accent"),
        "accent-strong": withVar("--c-accent-strong"),
        "accent-soft": withVar("--c-accent-soft"),
        "accent-ink": withVar("--c-accent-ink"),
        btn: withVar("--c-btn"),
        "btn-hover": withVar("--c-btn-hover"),
        brand: {
          blue: "#2089D1",
          navy: "#131F3A",
          cyan: "#06B6D4",
          slate: "#5E6F84",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-jakarta)", "var(--font-inter)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 8px 24px -8px rgba(19, 31, 58, 0.10)",
        lift: "0 18px 40px -18px rgba(19, 31, 58, 0.22)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "pulse-dot": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.35" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.5s cubic-bezier(0.2, 0, 0, 1) both",
        "pulse-dot": "pulse-dot 2s ease-in-out infinite",
        float: "float 5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
