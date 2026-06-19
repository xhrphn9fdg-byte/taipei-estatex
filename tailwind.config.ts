import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#16202a",
        graphite: "#27323f",
        harbor: "#0f766e",
        mint: "#c7f0e8",
        gold: "#d8a847",
        cloud: "#f6f8fb",
        line: "#dfe7ee"
      },
      boxShadow: {
        soft: "0 18px 45px rgba(22, 32, 42, 0.10)"
      }
    }
  },
  plugins: []
};

export default config;
