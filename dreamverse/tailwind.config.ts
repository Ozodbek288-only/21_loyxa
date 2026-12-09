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
        cosmic: {
          bg: "#070510",
          secondary: "#100B20",
          purple: "#A855F7",
          blue: "#38BDF8",
          pink: "#EC4899",
          text: "#FFFFFF",
          muted: "#A1A1AA",
        },
      },
      backgroundImage: {
        "cosmic-radial":
          "radial-gradient(circle at 50% 0%, rgba(168, 85, 247, 0.18), rgba(56, 189, 248, 0.08) 45%, rgba(7, 5, 16, 1) 80%)",
        "nebula-glow":
          "linear-gradient(135deg, rgba(168,85,247,0.22), rgba(56,189,248,0.16), rgba(236,72,153,0.18))",
      },
      boxShadow: {
        neon: "0 0 25px rgba(168, 85, 247, 0.35), 0 0 50px rgba(56, 189, 248, 0.15)",
        "neon-pink": "0 0 25px rgba(236, 72, 153, 0.4)",
      },
      animation: {
        "pulse-slow": "pulse 6s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        float: "float 8s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
