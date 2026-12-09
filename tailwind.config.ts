import type { Config } from "tailwindcss";
const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        blush: "#F8E5E8",
        floral: "#F5B5C8",
        pink: "#C2185B",
        wine: "#8B1E3F",
        gold: "#D4A017",
        pearl: "#FFF8F5",
      },
      fontFamily: { display: ["Georgia", "serif"] },
    },
  },
  plugins: [],
};
export default config;
