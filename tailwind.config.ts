import type { Config } from "tailwindcss";

/**
 * Design tokens migrated 1:1 from the source HTML's inline
 * `tailwind.config` (CDN build) — values are preserved exactly,
 * including the non-standard/muted color literals.
 */
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0a0a0a",
        accent: "#0000DB",
        soft: "rgba(10, 10, 10, 0.025)",
        line: "rgba(10, 10, 10, 0.1)",
      },
      fontFamily: {
        sans: ["Arial", "Helvetica", "sans-serif"],
        display: ["Arial", "Helvetica", "sans-serif"],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(10, 10, 10, 0.04)",
      },
      keyframes: {
        marquee: { to: { transform: "translateX(calc(-25% - 0.5625rem))" } },
      },
      animation: {
        marquee: "marquee 26s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
