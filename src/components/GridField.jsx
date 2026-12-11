import React from "react";
import { useReducedMotion } from "framer-motion";

// Фоновая «клетка» (как миллиметровка). Базовый слой полупрозрачный и не яркий,
// второй слой с тем же рисунком режется маской по кругу вокруг курсора — поэтому
// клетка становится чуть ярнее там, где сейчас указатель. Мягко «доезжает» до него.

const RADIUS = 210; // px — радиус подсветки вокруг курсора
const EASE = 0.13; // 0..1 — насколько быстро подсветка догоняет курсор

export default function GridField() {
  const reduce = useReducedMotion();
  const spotRef = React.useRef(null);

  React.useEffect(() => {
    if (reduce) return undefined;
    const target = { x: -9999, y: -9999 };
    const pos = { x: -9999, y: -9999 };
    let raf = 0;
    let live = false;

    const onMove = (e) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (!live) {
        live = true;
        pos.x = target.x;
        pos.y = target.y;
      }
    };

    const paint = () => {
      pos.x += (target.x - pos.x) * EASE;
      pos.y += (target.y - pos.y) * EASE;
      const el = spotRef.current;
      if (el) {
        const g = `radial-gradient(${RADIUS}px ${RADIUS}px at ${pos.x.toFixed(1)}px ${pos.y.toFixed(1)}px, #000 0%, rgba(0,0,0,0.55) 42%, transparent 76%)`;
        el.style.webkitMaskImage = g;
        el.style.maskImage = g;
      }
      raf = requestAnimationFrame(paint);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(paint);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [reduce]);

  if (reduce) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0">
      {/* базовая клетка — еле заметная */}
      <div className="grid-cell absolute inset-0 opacity-[0.1]" />
      {/* та же клетка, но ярче и только вокруг курсора */}
      <div ref={spotRef} className="absolute inset-0">
        <div className="grid-cell grid-cell--bold absolute inset-0" />
      </div>
    </div>
  );
}
