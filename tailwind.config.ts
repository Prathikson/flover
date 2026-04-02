import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./lib/**/*.{js,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        // Red Hat Display is modern and clean without being "boxy"
        sans: ['"Red Hat Display"', 'sans-serif'], 
        // Cormorant Garamond provides that high-fashion "Vogue" serif look
        serif: ['"Cormorant Garamond"', 'serif'],
      },
      colors: {
        ink: '#0a0a0a',
        paper: '#ffffff',
        accent: '#8a7968', // Muted taupe/earthy luxury tone
      },
      letterSpacing: {
        luxury: '0.3em',
        editorial: '0.05em',
      }
    },
  },
  plugins: [],
};
export default config;