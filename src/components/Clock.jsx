import React from "react";
import { TZ_LABEL, stamp } from "../time.mjs";

// Тикающие часы + дата (UTC+5). Состояние живёт только здесь — тик секнуды не
// перерисовывает весь экран.

export default function Clock({ className = "" }) {
  const [now, setNow] = React.useState(() => stamp());

  React.useEffect(() => {
    const id = setInterval(() => setNow(stamp()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      className={
        "pointer-events-none fixed left-4 top-3 z-30 select-none text-[10px] uppercase leading-4 tracking-widest text-mute sm:left-8" +
        (className ? " " + className : "")
      }
    >
      <span className="text-paper">{now.time}</span>
      <span> · {TZ_LABEL}</span>
      <span className="block">{now.date}</span>
    </div>
  );
}
