import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand
        primary: {
          DEFAULT: "#7C5CFC",
          foreground: "#FFFFFF",
          50: "#F0EDFF",
          100: "#E0DAFF",
          200: "#C4B8FE",
          300: "#A896FD",
          400: "#9282FC",
          500: "#7C5CFC",
          600: "#6A4AE8",
          700: "#5838D4",
          800: "#4626C0",
          900: "#3414AC",
        },
        // Neutrals
        background: "#F7F8FA",
        card: "#FFFFFF",
        border: "#E5E7EB",
        muted: {
          DEFAULT: "#F7F8FA",
          foreground: "#6B7280",
        },
        foreground: "#1A1D21",
        "secondary-text": "#6B7280",
        "disabled-text": "#9CA3AF",
        // Status
        success: {
          DEFAULT: "#22C55E",
          foreground: "#FFFFFF",
        },
        warning: {
          DEFAULT: "#F59E0B",
          foreground: "#FFFFFF",
        },
        danger: {
          DEFAULT: "#EF4444",
          foreground: "#FFFFFF",
        },
        info: {
          DEFAULT: "#3B82F6",
          foreground: "#FFFFFF",
        },
        // Sidebar
        sidebar: {
          DEFAULT: "#FFFFFF",
          foreground: "#1A1D21",
          accent: "#F0EDFF",
          border: "#E5E7EB",
        },
      },
      borderRadius: {
        lg: "8px",
        md: "8px",
        sm: "6px",
      },
      fontSize: {
        "heading-xl": ["24px", { lineHeight: "1.2", fontWeight: "700" }],
        "heading-lg": ["20px", { lineHeight: "1.2", fontWeight: "600" }],
        "heading-md": ["16px", { lineHeight: "1.3", fontWeight: "600" }],
        "body-md": ["14px", { lineHeight: "1.5", fontWeight: "400" }],
        "body-sm": ["13px", { lineHeight: "1.5", fontWeight: "400" }],
        "body-xs": ["12px", { lineHeight: "1.5", fontWeight: "400" }],
        "label-md": ["14px", { lineHeight: "1.5", fontWeight: "500" }],
        "label-sm": ["12px", { lineHeight: "1.5", fontWeight: "500" }],
      },
      spacing: {
        "18": "4.5rem",
        "88": "22rem",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
