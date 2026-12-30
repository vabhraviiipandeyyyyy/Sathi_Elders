import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: { mist: "#F3F4F6", medical: "#1D4ED8", bright: "#2563EB", ink: "#111827", slate: "#4B5563" },
      fontFamily: { sans: ['"Atkinson Hyperlegible"', "system-ui", "sans-serif"] },
    },
  },
  plugins: [],
};
export default config;
