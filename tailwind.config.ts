import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#01072a",
          200: "#00aeea",
          300: "#ffc000",
        },
      },
      fontFamily: {
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          "SF Pro Display",
          "SF Pro Text",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "3rem",
      },
      boxShadow: {
        neuro: "10px 10px 30px 0px rgba(189,189,189,0.4), -10px -10px 30px 0px #f5f5f5",
        "card-blue": "0px 34px 90px -28px rgba(0,174,234,0.4)",
      },
    },
  },
  plugins: [],
};

export default config;
