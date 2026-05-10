/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#c8440f",
          dark: "#a33a0d",
          light: "#e85d25",
        },
        gold: "#d4a017",
        ink: "#0f0e0d",
        cream: "#f5f0e8",
        muted: "#7a7065",
        border: "#e5ddd0",
      },
      fontFamily: {
        display: ["Georgia", "serif"],
        body: ["system-ui", "sans-serif"],
      },
      keyframes: {
        fadeIn: { from: { opacity: 0, transform: "translateY(8px)" }, to: { opacity: 1, transform: "translateY(0)" } },
        slideIn: { from: { transform: "translateX(100%)" }, to: { transform: "translateX(0)" } },
        toastIn: { from: { opacity: 0, transform: "translateY(16px) scale(.96)" }, to: { opacity: 1, transform: "translateY(0) scale(1)" } },
      },
      animation: {
        fadeIn: "fadeIn 0.3s ease",
        slideIn: "slideIn 0.3s ease",
        toastIn: "toastIn 0.35s cubic-bezier(.22,1,.36,1)",
      },
    },
  },
  plugins: [],
};
