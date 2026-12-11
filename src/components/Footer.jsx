import React from "react";
import { profile } from "../data.mjs";
import { Scramble } from "./fx.jsx";

export default function Footer() {
  return (
    <footer className="relative z-10 shrink-0 border-t border-line">
      <div className="mx-auto max-w-6xl px-4 py-6 text-[10px] uppercase tracking-widest text-mute sm:px-6">
        <Scramble text={profile.copyright} />
      </div>
    </footer>
  );
}
