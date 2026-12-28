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
        "black": "#0C0C0C",
        "green-ap": "#40F290",
        "blue-ap": "#4A75E2"
      },
      animation: {
        'spin-slow': 'spin 18s linear infinite',
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      fontFamily: { 
        "titillium": ['Titillium Web', 'sans-serif'] 
      } 
    },
  },
  plugins: [
    require('tailwindcss-animated')
  ],
};
export default config;
