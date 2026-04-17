/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
      },
      colors: {
        primary: {
          50: "#eff6ff",
          100: "#dbeafe",
          200: "#bfdbfe",
          400: "#60a5fa",
          500: "#3b82f6",
          600: "#2563eb",
          700: "#1d4ed8",
          800: "#1e40af",
          900: "#1e3a8a",
        },
        accent: "#06b6d4",
      },
      animation: {
        "fade-up": "fadeUp 0.5s ease forwards",
        "fade-in": "fadeIn 0.4s ease forwards",
        "slide-in-left": "slideInLeft 0.4s ease forwards",
        "slide-in-right": "slideInRight 0.4s ease forwards",
        "pulse-dot": "pulseDot 2s ease infinite",
        "float": "float 3s ease-in-out infinite",
        "bounce-dot": "bounceDot 1.2s ease infinite",
        "spin-slow": "spin 1s linear infinite",
        "bar-grow": "barGrow 0.8s ease forwards",
      },
      keyframes: {
        fadeUp: {
          from: { opacity: 0, transform: "translateY(20px)" },
          to: { opacity: 1, transform: "translateY(0)" },
        },
        fadeIn: {
          from: { opacity: 0 },
          to: { opacity: 1 },
        },
        slideInLeft: {
          from: { opacity: 0, transform: "translateX(-20px)" },
          to: { opacity: 1, transform: "translateX(0)" },
        },
        slideInRight: {
          from: { opacity: 0, transform: "translateX(20px)" },
          to: { opacity: 1, transform: "translateX(0)" },
        },
        pulseDot: {
          "0%, 100%": { opacity: 1 },
          "50%": { opacity: 0.3 },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        bounceDot: {
          "0%, 80%, 100%": { transform: "scale(0.7)", opacity: "0.4" },
          "40%": { transform: "scale(1.1)", opacity: "1" },
        },
        barGrow: {
          from: { width: "0%" },
          to: { width: "var(--bar-width)" },
        },
      },
      boxShadow: {
        card: "0 4px 24px rgba(37,99,235,0.08)",
        "card-hover": "0 8px 32px rgba(37,99,235,0.14)",
        glass: "0 8px 32px rgba(0,0,0,0.08)",
      },
      backgroundImage: {
        "hero-gradient": "linear-gradient(135deg, #f0f7ff 0%, #e8f4fd 40%, #f0fdf4 100%)",
        "blue-gradient": "linear-gradient(135deg, #2563eb 0%, #1d4ed8 60%, #1e3a8a 100%)",
        "accent-gradient": "linear-gradient(135deg, #2563eb, #06b6d4)",
      },
    },
  },
  plugins: [],
};
