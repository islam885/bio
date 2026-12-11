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

// Растровое проявление заголовка: символы проявляются по пикселю, вразнобой.
export function PixelText({ text, className = "", as = "span" }) {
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
            duration: 0.35,
            delay: Math.random() * 0.45 + i * 0.018,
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
  const ref = React.useRef(null);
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

  return (
    <span ref={ref} className={className}>
      {rendered}
    </span>
  );
}

// Строка-« терминал» с печатающимся текстом и мигающим курсором.
export function TypeLine({ text, className = "", speed = 28, startDelay = 0 }) {
  const reduce = useReducedMotion();
  const [n, setN] = React.useState(reduce ? text.length : 0);

  React.useEffect(() => {
    if (reduce) return;
    let i = 0;
    let interval;
    const t = setTimeout(() => {
      interval = setInterval(() => {
        i += 1;
        setN(i);
        if (i >= text.length) clearInterval(interval);
      }, speed);
    }, startDelay);
    return () => {
      clearTimeout(t);
      clearInterval(interval);
    };
  }, [text, speed, reduce, startDelay]);

  return (
    <span className={className}>
      {text.slice(0, n)}
      <span className="animate-blink" aria-hidden>
        ▌
      </span>
      <span className="sr-only">{text}</span>
    </span>
  );
}
