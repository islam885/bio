import React from "react";
import { useReducedMotion } from "framer-motion";

// Тот самый 👋. Слот под него расширяется из нуля по ширине, поэтому текст мягко
// разъезжается, когда кисть появляется, и возвращается на место, когда уходит.

export default function Hand({ on, className = "" }) {
  const reduce = useReducedMotion();
  const out = !on || reduce;
  return (
    <span
      aria-hidden
      className={
        "inline-flex shrink-0 items-center overflow-hidden align-middle leading-none transition-[width,opacity,filter] duration-300 ease-out " +
        (out
          ? "pointer-events-none w-0 scale-[0.4] opacity-0 blur-[2px]"
          : "w-[1.15em] scale-100 opacity-100 blur-0") +
        (className ? " " + className : "")
      }
      style={{ height: "1.05em" }}
    >
      <span className="hand-wave inline-block" style={{ transformOrigin: "50% 88%" }}>
        👋
      </span>
    </span>
  );
}
