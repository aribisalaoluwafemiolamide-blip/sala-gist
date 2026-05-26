import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          green: "#0E7A3E",
          dark: "#0F172A",
          soft: "#E9F8EF",
          accent: "#1FAA59"
        }
      },
      fontFamily: {
        sans: ["var(--font-poppins)", "sans-serif"],
        serif: ["var(--font-merriweather)", "serif"]
      },
      boxShadow: {
        card: "0 8px 26px rgba(2, 44, 15, 0.08)"
      },
      backgroundImage: {
        "hero-mesh":
          "radial-gradient(circle at 20% 20%, rgba(31,170,89,0.18), transparent 35%), radial-gradient(circle at 80% 0, rgba(14,122,62,0.18), transparent 35%)"
      }
    }
  },
  plugins: []
};

export default config;
