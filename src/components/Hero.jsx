import { profile } from "../data.mjs";
import { PixelText, TypeLine } from "./fx.jsx";
import Wireframe from "./Wireframe.jsx";
import { motion } from "framer-motion";

// Фото положите в src/assets/ как avatar(.jpg|.png|.webp) и подключите ниже —
// сейчас заглушка с wireframe-кубом.
// import avatarUrl from "../assets/avatar.jpg";

export default function Hero() {
  return (
    <section
      id="top"
      className="mx-auto flex min-h-svh max-w-6xl flex-col items-start justify-center px-4 pb-16 pt-24 sm:px-6"
    >
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="mb-8 text-xs uppercase text-mute"
      >
        <TypeLine text={`> ${profile.since} — USER.LOCAL — IDLE`} startDelay={300} />
      </motion.p>

      <div className="flex w-full flex-col items-start gap-10 md:flex-row md:items-center md:gap-16">
        {/* Аватар: квадрат со скруглениями (заглушка до загрузки фото) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="dot-grid relative flex aspect-square w-56 shrink-0 items-center justify-center rounded-2xl border border-line bg-panel sm:w-72"
        >
          {/* <img src={avatarUrl} alt={profile.avatarAlt} className="h-full w-full rounded-2xl object-cover grayscale" /> */}
          <Wireframe shape="cube" className="h-1/2 w-auto text-paper opacity-90" />
          <span className="absolute bottom-2 right-3 text-[9px] text-mute">
            IMG_PENDING
          </span>
        </motion.div>

        <div>
          <h1 className="font-pixel text-4xl leading-[1.05] sm:text-6xl">
            {profile.greeting[0] && (
              <PixelText text={profile.greeting[0]} className="block" />
            )}
            <span className="block text-mute">&gt;</span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.7 }}
            className="mt-6 font-pixel text-lg tracking-widest"
          >
            <span className="text-paper">{profile.handle}</span>
            <span className="text-mute"> // {profile.age}</span>
          </motion.p>

          {/* Соцсети */}
          <motion.ul
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.7 }}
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

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="mt-16 w-full border-t border-dashed border-line pt-4 text-[10px] uppercase tracking-widest text-mute"
      >
        // END_OF_PAGE
      </motion.div>
    </section>
  );
}
