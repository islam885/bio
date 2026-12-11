import React from "react";
import { useReducedMotion } from "framer-motion";

// 👋. Слот под ним фиксированного размера и НИЧЕГO не анимирует ширину: чтобы
// эмодзи не сдвигал соседний текст вообще. Ничего не обрезаем — overflow не режем,
// размер задан с запасом. По клику эмодзи просто проявляется/гаснет и машет кистью.

export default function Hand({ on, className = "" }) {
  const reduce = useReducedMotion();
  const out = !on || reduce;
  return (
    <span
      aria-hidden
      className={
        // фиксированный бокс: ширина и высота постоянные, transition только на
        // прозрачность/фокус — текст вокруг не двигается ни на пиксель
        "pointer-events-none inline-grid shrink-0 place-items-center align-middle " +
        (out ? "opacity-0 blur-[2px]" : "opacity-100 blur-0") +
        " transition-[opacity,filter] duration-300 ease-out" +
        (className ? " " + className : "")
      }
      style={{ width: "1.2em", height: "1.2em" }}
    >
      <span
        className="hand-wave inline-block leading-none"
        style={{ transformOrigin: "50% 88%" }}
      >
        👋
      </span>
    </span>
  );
}
