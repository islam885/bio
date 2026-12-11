import React from "react";
import { useReducedMotion } from "framer-motion";

// «iOS-эмодзи» руки: свой SVG в стилистике Apple Color Emoji (жёлтая ладонь без
// обводки + дуги движения).
//
// Слот под эмодзи расширяется из нуля по ширине, поэтому текст мягко разъезжается,
// когда кисть появляется, и возвращается на место, когда она уходит.

const PLATE = "rounded-[24%] bg-panel";

export default function Hand({ on, className = "" }) {
  const reduce = useReducedMotion();
  const out = !on || reduce;

  return (
    <span
      aria-hidden
      className={
        "relative inline-flex shrink-0 items-center overflow-hidden align-middle transition-[width,opacity,filter] duration-500 ease-out " +
        (out
          ? "pointer-events-none w-0 scale-50 opacity-0 blur-[3px]"
          : "w-[1.32em] scale-100 opacity-100 blur-0") +
        " " +
        className
      }
      style={{ height: "1.15em" }}
    >
      <span className={"grid size-[1.05em] shrink-0 place-items-center text-paper " + PLATE}>
        <svg viewBox="0 0 32 32" className="size-[0.95em]" fill="none">
          <defs>
            <linearGradient
              id="hand-skin"
              x1="9"
              y1="4"
              x2="24"
              y2="27"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#FFDD8E" />
              <stop offset="0.52" stopColor="#F5BC53" />
              <stop offset="1" stopColor="#D8912B" />
            </linearGradient>
          </defs>

          {/* дуги движения */}
          <g
            className="hand-arcs"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
          >
            <path d="M8.4 12.2 C7 13.8 7 16.4 8.4 18" strokeOpacity="0.5" />
            <path d="M5.4 9.9 C2.8 12.6 2.8 19.4 5.4 22.1" strokeOpacity="0.26" />
          </g>

          <HandShape />
        </svg>
      </span>
    </span>
  );
}

// Ладонь с растопыренными пальцами; покачивается вокруг запястья.
function HandShape() {
  return (
    <g
      className="hand-wave"
      fill="url(#hand-skin)"
      style={{ transformOrigin: "19px 28px" }}
    >
      {/* большой палец */}
      <rect
        x="8.9"
        y="14.4"
        width="6.2"
        height="3.9"
        rx="1.95"
        transform="rotate(-33 12 16.35)"
      />
      {/* мизинец (согнут) */}
      <rect
        x="15.6"
        y="12.4"
        width="5.4"
        height="7.4"
        rx="2.7"
        transform="rotate(-21 18.3 16.1)"
      />
      {/* три прямых пальца */}
      <rect x="14.1" y="4.9" width="4.1" height="12.6" rx="2.05" />
      <rect x="18.7" y="3.7" width="4.1" height="13.8" rx="2.05" />
      <rect
        x="23.3"
        y="5.5"
        width="4.1"
        height="12"
        rx="2.05"
        transform="rotate(17 23.95 13.8)"
      />
      {/* ладонь */}
      <rect x="13.6" y="12.8" width="13.2" height="12.6" rx="5.4" />
      {/* сгиб */}
      <path
        d="M18.6 23.2 C18.6 26.2 20.4 27.8 22.8 27.8"
        stroke="#C07F22"
        strokeOpacity="0.5"
        strokeWidth="1"
        fill="none"
      />
    </g>
  );
}
