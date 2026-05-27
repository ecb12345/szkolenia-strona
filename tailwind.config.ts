import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        heading: ["var(--font-raleway)", "sans-serif"],
      },
      colors: {
        primary: {
          600: "#4f46e5", // indigo-600
        },
        background: "#f8fafc", // slate-50
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
};
export default config;
