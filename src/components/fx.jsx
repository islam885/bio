import React from "react";
import { motion, useReducedMotion } from "framer-motion";

// Появление блока при скролле: мягкий выезд снизу.
export function Reveal({ children, delay = 0, y = 28, className }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

// Растровое проявление заголовка: символы проявляются СТРОГО по порядку,
// слева направо, один за другим (не вразнобой).
export function PixelText({ text, className = "", as = "span", step = 26, delay = 0 }) {
  const reduce = useReducedMotion();
  const Cmp = motion[as] ?? motion.span;
  const chars = [...text];
  if (reduce) return <span className={className}>{text}</span>;
  return (
    <Cmp aria-label={text} className={className} aria-hidden={undefined}>
      {chars.map((ch, i) => (
        <motion.span
          key={i}
          aria-hidden
          className="inline-block"
          initial={{ opacity: 0, filter: "blur(4px)", scale: 0.6 }}
          whileInView={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{
            duration: 0.26,
            delay: delay + i * (step / 1000),
            ease: "easeOut",
          }}
        >
          {ch === " " ? "\u00A0" : ch}
        </motion.span>
      ))}
    </Cmp>
  );
}

// Эффект «расшифровки»: символы перебираются до нужного.
export function Scramble({ text, className = "", startDelay = 0 }) {
  const reduce = useReducedMotion();
  const [rendered, setRendered] = React.useState(reduce ? text : "");

  React.useEffect(() => {
    if (reduce) return;
    const glyphs = "01<>/\\#@$%&*+=—";
    let frame = 0;
    let raf;
    let timer;
    const total = 26;
    const tick = () => {
      frame += 1;
      const solved = Math.floor((frame / total) * text.length);
      const out = [...text]
        .map((ch, i) => {
          if (ch === " ") return " ";
          if (i < solved) return ch;
          return glyphs[Math.floor(Math.random() * glyphs.length)];
        })
        .join("");
      setRendered(out);
      if (frame < total) raf = requestAnimationFrame(() => tick());
      else setRendered(text);
    };
    timer = setTimeout(() => {
      raf = requestAnimationFrame(tick);
    }, startDelay);
    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, [text, reduce, startDelay]);

  return <span className={className}>{rendered}</span>;
}
