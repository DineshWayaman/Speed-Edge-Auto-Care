import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        /* Core backgrounds */
        base:             "#060608",
        surface:          "#0E0E10",
        card:             "#111114",
        elevated:         "#1C1C21",
        light:            "#F4F3EE",
        "light-alt":      "#ECEAE4",
        /* Brand gold */
        gold:             "#E8A000",
        "gold-dark":      "#C07800",
        "gold-light":     "#FFD166",
        /* Dark text (for light-bg sections) */
        "text-dark":      "#0A0A0C",
        "text-dark-sec":  "#3D3D44",
        "text-dark-muted":"#7A7A84",
        /* Light text */
        primary:          "#F2F2F2",
        secondary:        "#888899",
        muted:            "#55555F",
        /* Borders */
        "border-light":   "#E2E0DA",
        /* Misc */
        whatsapp:         "#25D366",
        green:            "#22C55E",
      },
      fontFamily: {
        display:   ["var(--font-display)"],
        body:      ["var(--font-body)"],
        condensed: ["var(--font-condensed)"],
      },
      fontSize: {
        "hero-sm": ["clamp(3rem,7vw,5rem)", { lineHeight: "0.95" }],
      },
      boxShadow: {
        "gold-sm":  "0 0 22px rgba(232,160,0,0.22)",
        "gold-md":  "0 0 44px rgba(232,160,0,0.32)",
        "gold-lg":  "0 8px 44px rgba(232,160,0,0.42)",
        "card-md":  "0 6px 32px rgba(0,0,0,0.55)",
        "card-lg":  "0 12px 60px rgba(0,0,0,0.7)",
      },
      backgroundImage: {
        "gradient-gold": "linear-gradient(135deg, #E8A000 0%, #FFD166 100%)",
        "gradient-hero": "linear-gradient(to bottom right, rgba(0,0,0,0.92) 0%, rgba(20,12,0,0.75) 50%, rgba(0,0,0,0.88) 100%)",
      },
      keyframes: {
        "fade-up": {
          "0%":   { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "pulse-gold": {
          "0%,100%": { boxShadow: "0 0 0 0 rgba(232,160,0,0)" },
          "50%":     { boxShadow: "0 0 0 8px rgba(232,160,0,0.15)" },
        },
      },
      animation: {
        "fade-up":    "fade-up 0.6s ease-out forwards",
        "pulse-gold": "pulse-gold 2.5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
