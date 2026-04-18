import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "Inter",
          "SF Pro Display",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "system-ui",
          "sans-serif",
        ],
      },
      colors: {
        ink: {
          950: "#050507",
          900: "#0a0a0c",
          800: "#111114",
          700: "#1a1a1f",
          600: "#2a2a30",
        },
        aurora: {
          violet: "#8b5cf6",
          indigo: "#6366f1",
          cyan: "#22d3ee",
          fuchsia: "#d946ef",
          gold: "#e7b271",
        },
      },
      backgroundImage: {
        "grid-fade":
          "linear-gradient(to bottom, transparent, #050507 80%), url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='40' height='40'><path d='M0 0H40V40' fill='none' stroke='%23ffffff' stroke-opacity='0.05'/></svg>\")",
        "aurora":
          "radial-gradient(60% 60% at 50% 40%, rgba(139,92,246,0.35) 0%, rgba(99,102,241,0.18) 35%, rgba(5,5,7,0) 70%)",
        "aurora-2":
          "radial-gradient(50% 50% at 70% 30%, rgba(34,211,238,0.25) 0%, rgba(217,70,239,0.18) 40%, rgba(5,5,7,0) 75%)",
      },
      boxShadow: {
        glow: "0 0 60px -10px rgba(139,92,246,0.55)",
        "glow-cyan": "0 0 80px -10px rgba(34,211,238,0.45)",
        "inner-card":
          "inset 0 1px 0 rgba(255,255,255,0.06), 0 1px 0 rgba(0,0,0,0.4), 0 40px 80px -40px rgba(0,0,0,0.9)",
      },
      keyframes: {
        float: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        "aurora-shift": {
          "0%,100%": { transform: "translate3d(0,0,0) scale(1)" },
          "50%": { transform: "translate3d(2%,-3%,0) scale(1.08)" },
        },
        "pulse-slow": {
          "0%,100%": { opacity: "0.4" },
          "50%": { opacity: "0.9" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        float: "float 7s ease-in-out infinite",
        "aurora-shift": "aurora-shift 16s ease-in-out infinite",
        "pulse-slow": "pulse-slow 4s ease-in-out infinite",
        marquee: "marquee 40s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
