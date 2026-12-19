import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        obsidian: "#09090B",
        carbon: "#121215",
        gunmetal: "#18181B",
        steel: { 700: "#27272A", 600: "#3F3F46", 400: "#A1A1AA", 300: "#D4D4D8" },
        alabaster: "#FAFAFA",
        coolslate: "#F4F4F5",
        wa: "#25D366",
        ember: { DEFAULT: "#F97316", 400: "#FB923C", 300: "#FDBA74" },
      },
      fontFamily: {
        display: ['"Archivo Variable"', "Archivo", "system-ui", "sans-serif"],
        wide: ['"Archivo Variable"', "Archivo", "system-ui", "sans-serif"],
        sans: ['"Archivo Variable"', "Archivo", "system-ui", "sans-serif"],
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        sheen: {
          "0%": { transform: "translateX(-120%) skewX(-20deg)" },
          "100%": { transform: "translateX(220%) skewX(-20deg)" },
        },
        pulseRing: {
          "0%": { boxShadow: "0 0 0 0 rgba(37,211,102,0.5)" },
          "100%": { boxShadow: "0 0 0 16px rgba(37,211,102,0)" },
        },
        heroZoom: {
          "0%": { transform: "scale(1.1)" },
          "100%": { transform: "scale(1)" },
        },
        emberPulse: {
          "0%,100%": { opacity: "0.75" },
          "50%": { opacity: "1" },
        },
        floaty: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
      animation: {
        marquee: "marquee 38s linear infinite",
        sheen: "sheen 3.4s ease-in-out infinite",
        pulseRing: "pulseRing 2s ease-out infinite",
        floaty: "floaty 6s ease-in-out infinite",
        heroZoom: "heroZoom 20s cubic-bezier(0.2,0.6,0.2,1) both",
        emberPulse: "emberPulse 7s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
