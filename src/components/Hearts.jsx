import React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

// Сердечки из символов. Стора (forwardRef) снаружи дергают .pop() — например клик
// по аватару. Спам кликов складывает их в ряд, но не больше ЛИМИТА: дальше старые
// вытесняются новыми.

const GLYPHS = ["♥", "♡", "❤", "<3", "❥"];
export const HEART_LIMIT = 8;

const Hearts = React.forwardRef(function Hearts(_, ref) {
  const reduce = useReducedMotion();
  const [items, setItems] = React.useState([]);
  const seq = React.useRef(0);
  const timers = React.useRef([]);

  React.useEffect(() => {
    const list = timers.current;
    return () => list.forEach(clearTimeout);
  }, []);

  React.useImperativeHandle(ref, () => ({
    pop() {
      if (reduce) return;
      const id = ++seq.current;
      const glyph = GLYPHS[(Math.random() * GLYPHS.length) | 0];
      const tilt = Math.round((Math.random() * 2 - 1) * 16);
      setItems((l) => [...l, { id, glyph, tilt }].slice(-HEART_LIMIT));
      timers.current.push(
        setTimeout(
          () => setItems((l) => l.filter((h) => h.id !== id)),
          1500 + Math.random() * 350
        )
      );
    },
  }));

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-x-0 top-2 z-30 flex justify-center px-4 sm:justify-end sm:px-8"
    >
      <ul className="flex items-end gap-1.5">
        <AnimatePresence>
          {items.map((h) => (
            <motion.li
              key={h.id}
              initial={{ opacity: 0, y: 16, scale: 0.3, rotate: 0 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotate: `${h.tilt}deg` }}
              exit={{ opacity: 0, y: -14, scale: 0.4 }}
              transition={{
                type: "spring",
                stiffness: 900,
                damping: 16,
                mass: 0.4,
              }}
              className="text-[11px] leading-none text-paper opacity-80"
            >
              {h.glyph}
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
});

export default Hearts;
