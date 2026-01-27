/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html",
  ],
  theme: {
    extend: {
      colors: {
        /* Semantic colors (required for border-border, bg-background, etc.) */
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",

        /* Primary brand color */
        primary: {
          50: "#f0f4ff",
          100: "#e0e9ff",
          200: "#c7d7fe",
          300: "#a5b8fc",
          400: "#818cf8",
          500: "#6366f1",
          600: "#4f46e5",
          700: "#4338ca",
          800: "#3730a3",
          900: "#312e81",
          DEFAULT: "#6366f1",
          foreground: "#ffffff",
        },

        /* Dark theme */
        dark: {
          50: "#1a1d35",
          100: "#161929",
          200: "#12151f",
          300: "#0e1119",
          400: "#0a0e27",
          500: "#080b1f",
          600: "#060817",
          700: "#04060f",
          800: "#020307",
          900: "#000000",
        },
      },

      fontFamily: {
        space: ['"Space Mono"', "monospace"],
        syne: ["Syne", "sans-serif"],
      },

      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        float: "float 6s ease-in-out infinite",
        glow: "glow 2s ease-in-out infinite alternate",
      },

      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        glow: {
          "0%": {
            boxShadow:
              "0 0 5px rgba(99,102,241,0.5), 0 0 10px rgba(99,102,241,0.3)",
          },
          "100%": {
            boxShadow:
              "0 0 10px rgba(99,102,241,0.8), 0 0 20px rgba(99,102,241,0.5)",
          },
        },
      },
    },
  },
  plugins: [],
};
