/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: "#0A192F",
        accent: "#00CFD5",
        "background-light": "#F8FAFC",
        "background-dark": "#020617",
        "card-dark": "#0F172A",
        "slate-custom": {
          50: "#f0f4ff",
          100: "#e0e9fe",
          200: "#c7d7fe",
          300: "#a1bcfe",
          400: "#7096fb",
          500: "#1152d4",
          600: "#2d5cf0",
          700: "#254ce0",
          800: "#2340b6",
          900: "#223990",
          950: "#101622",
        },
        "brand-primary": "#1152d4",
        "brand-secondary": "#0d9488",
      },
      fontFamily: {
        display: ["Plus Jakarta Sans", "Space Grotesk", "sans-serif"],
        sans: ["Inter", "sans-serif"],
      },
      borderRadius: {
        DEFAULT: "0.5rem",
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
  ],
}
