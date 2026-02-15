/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "elegant-gold": "#D4AF37",
        charcoal: "#2C3E50",
        slate: "#34495E",
        sage: "#87A96B",
        cream: "#F5F5F0",
        taupe: "#8B7355",
        "dark-charcoal": "#1A252F",
      },
      fontFamily: {
        playfair: ["Playfair Display", "serif"],
        cormorant: ["Cormorant Garamond", "serif"],
        montserrat: ["Montserrat", "sans-serif"],
        lato: ["Lato", "sans-serif"],
      },
      backgroundImage: {
        "gradient-elegant": "linear-gradient(135deg, #2C3E50 0%, #1A252F 100%)",
        "gradient-gold": "linear-gradient(135deg, #D4AF37 0%, #B7950B 100%)",
        "gradient-subtle":
          "linear-gradient(to right, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)",
      },
      boxShadow: {
        elegant: "0 10px 30px rgba(0, 0, 0, 0.08)",
        "elegant-lg": "0 15px 50px rgba(0, 0, 0, 0.12)",
        "gold-glow": "0 0 20px rgba(212, 175, 55, 0.3)",
      },
      animation: {
        "fade-in": "fadeIn 0.8s ease-in-out",
        "slide-up": "slideUp 0.6s ease-out",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(20px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};
