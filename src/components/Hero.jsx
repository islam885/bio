import React from "react";
import { motion } from "framer-motion";
import { profile } from "../data.mjs";
import { PixelText } from "./fx.jsx";
import GlyphAvatar from "./GlyphAvatar.jsx";
import Hand from "./Hand.jsx";
import Hearts from "./Hearts.jsx";

// Порядок появления: сначала собирается аватар, и только потом, следом за ним,
// по символам проявляется текст.
//   клик по аватару  → сердечки сверху (лимит HEART_LIMIT) + пересборка мозаики
//   клик по надписи  → эмодзи-кисть машет пару секунд и прячется

const MOSAIC_MS = 1750; // сколько живёт сборка портрета из символов
const HAND_MS = 2100;   // сколько кисть видна

export default function Hero() {
  const hearts = React.useRef(null);
  const handTimer = React.useRef(0);
  const [wave, setWave] = React.useState(0); // счётчик кликов — на нём же перезапускается анимация
  const on = wave > 0;

  React.useEffect(() => () => clearTimeout(handTimer.current), []);

  const hi = () => {
    setWave((v) => v + 1);
    clearTimeout(handTimer.current);
    handTimer.current = setTimeout(() => setWave(0), HAND_MS);
  };

  return (
    <section
      id="top"
      className="relative z-10 mx-auto flex min-h-svh max-w-6xl flex-col items-start justify-center px-4 py-20 sm:px-6"
    >
      <Hearts ref={hearts} />

      <div className="flex w-full flex-col items-start gap-10 md:flex-row md:items-center md:gap-16">
        {/* 1. Аватар: собирается символами по яркости, затем проявляется фото */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="dot-grid relative aspect-square w-56 shrink-0 overflow-hidden rounded-2xl border border-line bg-panel outline-none transition-transform duration-200 focus-visible:ring-1 focus-visible:ring-paper focus-visible:ring-offset-2 focus-visible:ring-offset-ink active:scale-[0.97] sm:w-72"
        >
          <GlyphAvatar
            src={profile.avatar}
            alt={profile.avatarAlt}
            ms={MOSAIC_MS}
            onTap={() => hearts.current?.pop()}
          />
        </motion.div>

        {/* 2. Текст проявляется только после аватара */}
        <div>
          <h1 className="font-pixel text-4xl leading-[1.05] sm:text-6xl">
            <button
              type="button"
              onClick={hi}
              aria-label={`${profile.greeting} — нажать`}
              className="block w-full text-left outline-none transition-transform duration-150 active:scale-[0.99] focus-visible:ring-1 focus-visible:ring-paper"
            >
              <Hand key={wave} on={on} />
              <PixelText
                text={profile.greeting}
                className="inline"
                delay={MOSAIC_MS / 1000}
              />
              <span className="block text-mute">&gt;</span>
            </button>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.95, duration: 0.7 }}
            className="mt-6 font-pixel text-lg tracking-widest"
          >
            <span className="text-paper">{profile.handle}</span>
            <span className="text-mute"> // {profile.age}</span>
          </motion.p>

          {/* Соцсети */}
          <motion.ul
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.2, duration: 0.7 }}
            className="mt-10 flex flex-wrap gap-3"
          >
            {profile.links.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-3 border border-line px-5 py-3 text-xs tracking-widest text-mute transition-colors duration-300 hover:border-paper hover:bg-paper hover:text-ink"
                >
                  {l.label}
                  <span className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                    ↗
                  </span>
                </a>
              </li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
