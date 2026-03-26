import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#faf5f5",
          100: "#f1e1e0",
          200: "#e3c2bf",
          300: "#d49f98",
          400: "#c17871",
          500: "#ac5d58",
          600: "#944743",
          700: "#7a3633",
          800: "#5c2726",
          900: "#3d1918"
        },
        gold: {
          100: "#fff6dc",
          300: "#f6dd8d",
          500: "#d4af37",
          700: "#9d7b18"
        }
      },
      boxShadow: {
        soft: "0 12px 40px rgba(17, 24, 39, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;
