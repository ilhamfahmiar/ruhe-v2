import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/sections/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ruhe: {
          charcoal: "#343D35",
          sand: "#B6B09A",
          ivory: "#E9E3D8",
          bronze: "#B18B64",
          muted: "#A7A49C",
          ink: "#232924",
          midnight: "#05070F",
          "midnight-deep": "#03040A",
          "midnight-surface": "#0B1020",
          "midnight-slate": "#11182C",
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', "Georgia", "serif"],
        sans: ['"Manrope"', "system-ui", "sans-serif"],
      },
      maxWidth: {
        editorial: "1440px",
      },
    },
  },
  plugins: [],
};

export default config;
