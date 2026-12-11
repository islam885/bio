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
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        grain: {
          "0%, 100%": { transform: "translate(0, 0)" },
          "10%": { transform: "translate(-2%, -3%)" },
          "30%": { transform: "translate(3%, -2%)" },
          "50%": { transform: "translate(-3%, 2%)" },
          "70%": { transform: "translate(2%, 3%)" },
          "90%": { transform: "translate(-2%, 1%)" },
        },
        blink: {
          "0%, 49%": { opacity: 1 },
          "50%, 100%": { opacity: 0 },
        },
      },
      animation: {
        marquee: "marquee 28s linear infinite",
        grain: "grain 0.9s steps(4) infinite",
        blink: "blink 1s steps(1) infinite",
      },
    },
  },
  plugins: [],
};
