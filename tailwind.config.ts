import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        tng: {
          blue: "#0066D4",
          blueDark: "#004FA3",
          blueLight: "#E8F2FF",
          yellow: "#FFCC00",
          yellowDark: "#E6B800",
          ink: "#0B1F3A",
          mute: "#6B7A90",
          bg: "#F4F7FB",
          card: "#FFFFFF",
          danger: "#E5484D",
          success: "#1FBF75",
          warn: "#F5A524",
        },
      },
      boxShadow: {
        soft: "0 6px 24px -8px rgba(11, 31, 58, 0.12)",
        ring: "0 0 0 6px rgba(0, 102, 212, 0.08)",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      borderRadius: {
        xl2: "1.25rem",
      },
    },
  },
  plugins: [],
};

export default config;
