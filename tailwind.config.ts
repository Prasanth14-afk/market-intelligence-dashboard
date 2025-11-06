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
        primary: {
          DEFAULT: "#2F4F4F",
          dark: "#1E3232",
          light: "#3D5F5F",
        },
        secondary: {
          DEFAULT: "#317873",
          dark: "#25615D",
          light: "#3E8F89",
        },
        accent: {
          DEFAULT: "#8A9A5B",
          dark: "#6F7D49",
          light: "#9FB072",
        },
        highlight: {
          DEFAULT: "#7C9FB0",
          dark: "#638091",
          light: "#93B3C3",
        },
        success: "#317873",
        warning: "#E88D9C",
        error: "#E88D9C",
        muted: {
          DEFAULT: "#F5F5F5",
          dark: "#E8E8E8",
          darker: "#D4D4D4",
        },
        text: {
          DEFAULT: "#2F4F4F",
          light: "#5D7373",
          lighter: "#8A9A9A",
        },
        thistle: {
          DEFAULT: "#CDB5CD",
          light: "#E6D5E6",
          dark: "#B399B3",
        },
        tearose: {
          DEFAULT: "#E88D9C",
          light: "#F5B5C0",
          dark: "#D66B7C",
        },
        vista: {
          DEFAULT: "#7C9FB0",
          light: "#A3C4D4",
          dark: "#5B7A8A",
        },
        myrtle: {
          DEFAULT: "#317873",
          light: "#4A9A95",
          dark: "#25615D",
        },
        brunswick: {
          DEFAULT: "#2F4F4F",
          light: "#3D6565",
          dark: "#1E3232",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "Courier New", "monospace"],
      },
      boxShadow: {
        card: "0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)",
        "card-hover": "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
      },
    },
  },
  plugins: [],
};

export default config;
