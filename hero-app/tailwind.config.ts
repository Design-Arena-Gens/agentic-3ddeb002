import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-space)", "sans-serif"],
        sans: ["var(--font-inter)", "sans-serif"]
      },
      colors: {
        accent: {
          50: "#eef7ff",
          100: "#d9ebff",
          200: "#b3d5ff",
          300: "#84b7ff",
          400: "#4f8cff",
          500: "#2563eb",
          600: "#1b4ac7",
          700: "#153aa0",
          800: "#132f7d",
          900: "#122a63"
        }
      },
      boxShadow: {
        halo: "0 0 60px rgba(79, 140, 255, 0.35)"
      },
      backgroundImage: {
        "mesh-gradient":
          "radial-gradient(circle at 20% 20%, rgba(37, 99, 235, 0.35), transparent 40%), radial-gradient(circle at 80% 20%, rgba(16, 185, 129, 0.25), transparent 45%), radial-gradient(circle at 50% 80%, rgba(244, 114, 182, 0.3), transparent 40%)"
      }
    }
  },
  plugins: []
};

export default config;
