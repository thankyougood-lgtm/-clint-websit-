/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Fraunces", "Georgia", "serif"],
      },
      colors: {
        ember: {
          50: "#fff8ed",
          100: "#ffefd4",
          200: "#ffdba8",
          300: "#ffc070",
          400: "#ff9b37",
          500: "#fd7e14",
          600: "#ee5f07",
          700: "#c54708",
          800: "#9c380f",
          900: "#7e3010",
          950: "#441606",
        },
        ink: {
          50: "#f7f6f4",
          100: "#eeece7",
          200: "#dcd8cf",
          300: "#c2bcae",
          400: "#a39b89",
          500: "#8b8171",
          600: "#746a5d",
          700: "#5f564c",
          800: "#514a43",
          900: "#2f2a25",
          950: "#1b1815",
        },
      },
      boxShadow: {
        soft: "0 1px 2px rgba(27,24,21,0.04), 0 12px 32px -12px rgba(27,24,21,0.14)",
        lift: "0 2px 4px rgba(27,24,21,0.05), 0 24px 48px -20px rgba(27,24,21,0.22)",
        glow: "0 12px 40px -12px rgba(253,126,20,0.55)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "pulse-ring": {
          "0%": { transform: "scale(0.9)", opacity: "0.7" },
          "100%": { transform: "scale(1.6)", opacity: "0" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.16,1,0.3,1) both",
        float: "float 6s ease-in-out infinite",
        "pulse-ring": "pulse-ring 2.4s ease-out infinite",
        marquee: "marquee 32s linear infinite",
      },
    },
  },
  plugins: [],
};
