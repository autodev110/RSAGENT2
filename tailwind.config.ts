import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"]
      },
      colors: {
        brand: {
          50: "#f0f8ff",
          100: "#d9ecff",
          200: "#b3d8ff",
          300: "#8cc4ff",
          400: "#66b0ff",
          500: "#3f9cff",
          600: "#1a88ff",
          700: "#006fe6",
          800: "#0056b3",
          900: "#003d80"
        }
      }
    }
  },
  plugins: []
};

export default config;
