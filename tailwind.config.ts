import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        base: { 900: "#070A12", 800: "#0B1020", 700: "#111827" },
        accent: { DEFAULT: "#75E6FF", violet: "#A78BFA" },
        success: "#42D392",
        warning: "#FFC66D",
        danger: "#FF5F72",
        ink: "#F7F9FC",
        muted: "#9CA8BA"
      },
      borderRadius: { glass: "20px" },
      boxShadow: {
        glass: "0 8px 32px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.12)",
        pop: "0 20px 60px rgba(0,0,0,0.5)"
      },
      fontFamily: { sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"] }
    }
  },
  plugins: []
};
export default config;
