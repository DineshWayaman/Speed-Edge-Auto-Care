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
        base:             "#FFFFFF",
        surface:          "#F5F5F5",
        card:             "#FFFFFF",
        elevated:         "#F0F0F0",
        light:            "#F8F8F8",
        "light-alt":      "#EFEFEF",
        /* Brand red */
        brand:            "#DC2626",
        "brand-dark":     "#B91C1C",
        gold:             "#DC2626",
        "gold-dark":      "#B91C1C",
        "gold-light":     "#EF4444",
        /* Dark nav/footer */
        "nav-dark":       "#111827",
        /* Dark text (default — light bg) */
        "text-dark":      "#1A1A1A",
        "text-dark-sec":  "#333333",
        "text-dark-muted":"#777777",
        /* Text tokens */
        primary:          "#1A1A1A",
        secondary:        "#555555",
        muted:            "#888888",
        /* Borders */
        "border-light":   "#E5E7EB",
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
        "hero-sm": ["clamp(3rem,7vw,5rem)", { lineHeight: "1.0" }],
      },
      boxShadow: {
        "gold-sm":  "0 0 22px rgba(220,38,38,0.18)",
        "gold-md":  "0 0 44px rgba(220,38,38,0.25)",
        "gold-lg":  "0 8px 44px rgba(220,38,38,0.30)",
        "card-md":  "0 4px 24px rgba(0,0,0,0.08)",
        "card-lg":  "0 8px 40px rgba(0,0,0,0.12)",
      },
      backgroundImage: {
        "gradient-gold":  "linear-gradient(135deg, #DC2626 0%, #EF4444 100%)",
        "gradient-brand": "linear-gradient(135deg, #DC2626 0%, #EF4444 100%)",
        "gradient-hero":  "linear-gradient(to bottom right, rgba(0,0,0,0.92) 0%, rgba(20,6,6,0.75) 50%, rgba(0,0,0,0.88) 100%)",
      },
      keyframes: {
        "fade-up": {
          "0%":   { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "pulse-gold": {
          "0%,100%": { boxShadow: "0 0 0 0 rgba(220,38,38,0)" },
          "50%":     { boxShadow: "0 0 0 8px rgba(220,38,38,0.15)" },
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
