import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "surface": "#fdf9f2",
        "on-surface": "#1c1c18",
        "on-surface-variant": "#594046",
        "primary": "#9a004a",
        "on-primary": "#ffffff",
        "primary-container": "#c31161",
        "surface-container-low": "#f7f3ec",
        "surface-container-high": "#ebe8e1",
        "outline": "#8d6f76",
        "outline-variant": "#e1bec5",
        "background": "#fdf9f2"
      },
      fontFamily: {
        sans: ["var(--font-lato)", "sans-serif"],
        heading: ["var(--font-newsreader)", "serif"],
      },
    },
  },
  plugins: [require("@tailwindcss/forms")],
};
export default config;
