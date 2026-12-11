import React from "react";
import { profile } from "../data.mjs";
import { Scramble } from "./fx.jsx";
import { stamp } from "../time.mjs";

export default function Footer() {
  const text = `© ${stamp().year} ${profile.name}`;
  return (
    <footer className="relative z-10 shrink-0 border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-wrap items-baseline justify-between gap-2 px-4 py-6 text-[10px] uppercase tracking-widest text-mute sm:px-6">
        <Scramble text={text} />
        <span>ALL_RIGHTS_RESERVED</span>
      </div>
    </footer>
  );
}
