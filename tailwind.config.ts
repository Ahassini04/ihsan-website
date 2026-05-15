import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#0f0b08",
          900: "#171110",
          800: "#1f1816",
          700: "#2a221e",
        },
        gold: {
          50: "#fdf7e3",
          100: "#f7e9b6",
          200: "#f0d985",
          300: "#e8c655",
          400: "#dcb33b",
          500: "#c89a2a",
          600: "#a47e22",
          700: "#7d601a",
          800: "#564213",
          900: "#33270b",
        },
      },
      fontFamily: {
        sans: [
          "var(--font-sans)",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "sans-serif",
        ],
      },
      backgroundImage: {
        "radial-gold":
          "radial-gradient(circle at 50% 0%, rgba(220,179,59,0.18), transparent 60%)",
        "gold-gradient":
          "linear-gradient(135deg, #f0d985 0%, #dcb33b 40%, #a47e22 100%)",
      },
      boxShadow: {
        glass: "0 8px 32px 0 rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.06)",
        "gold-glow": "0 0 40px rgba(220,179,59,0.35)",
        "gold-glow-lg": "0 0 80px rgba(220,179,59,0.45)",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-slow": "float 9s ease-in-out infinite",
        shimmer: "shimmer 3s linear infinite",
        "pulse-gold": "pulse-gold 2.5s ease-in-out infinite",
        "spin-slow": "spin 14s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "pulse-gold": {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(220,179,59,0.4)" },
          "50%": { boxShadow: "0 0 0 18px rgba(220,179,59,0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
