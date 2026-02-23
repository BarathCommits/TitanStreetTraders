import type { Config } from "tailwindcss"

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        // Sophisticated dark theme palette
        primary: {
          bg: "#0F1419",
          secondary: "#161B22",
        },
        text: {
          primary: "#E6EDF3",
          secondary: "#8B98A5",
        },
        accent: {
          positive: "#00C4B4",
          negative: "#FF6B6B",
          gold: "#D4A017",
        },
        border: "#2A333D",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
}
export default config
