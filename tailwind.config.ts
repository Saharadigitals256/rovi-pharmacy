import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        rovi: { 950: "#06231a", 900: "#0a3d2c", 800: "#0e5c42", 700: "#127a57", 600: "#17936a", 100: "#d9f2e6", 50: "#ecf8f2" },
        mint: "#d9f2e6",
      },
      fontFamily: { sans: ["Inter", "Manrope", "system-ui", "sans-serif"] },
    },
  },
  plugins: [],
};
export default config;
