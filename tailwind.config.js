/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#000000",
        panel: "#111111",
        line: "#222222",
        mute: "#888888",
        paper: "#ffffff",
      },
      fontFamily: {
        pixel: ['"Silkscreen"', "monospace"],
        mono: ['"JetBrains Mono"', "monospace"],
      },
      letterSpacing: {
        mega: "0.35em",
      },
      keyframes: {
        grain: {
          "0%, 100%": { transform: "translate(0, 0)" },
          "10%": { transform: "translate(-2%, -3%)" },
          "30%": { transform: "translate(3%, -2%)" },
          "50%": { transform: "translate(-3%, 2%)" },
          "70%": { transform: "translate(2%, 3%)" },
          "90%": { transform: "translate(-2%, 1%)" },
        },
      },
      animation: {
        grain: "grain 0.9s steps(4) infinite",
      },
    },
  },
  plugins: [],
};
