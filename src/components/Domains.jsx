import React from "react";
import { profile } from "../data.mjs";
import { PixelText } from "./fx.jsx";

// Коллекция доменов. Никаких выдуманных статусов («жив домен или нет» я не знаю) —
// только сам хост: имя + TLD. Клик по строке кладёт хост в буфер: navigator.clipboard
// пишет напрямую, а не через событие copy, поэтому глобальный запрет копирования
// на него не влияет.

// домен → [имя, TLD]; для pp.ua режем по первой точке: downer + .pp.ua
function split(host) {
  const i = host.indexOf(".", 1);
  return i < 0 ? [host, ""] : [host.slice(0, i), host.slice(i)];
}

export default function Domains() {
  const [copied, setCopied] = React.useState("");

  React.useEffect(() => {
    if (!copied) return undefined;
    const t = setTimeout(() => setCopied(""), 1600);
    return () => clearTimeout(t);
  }, [copied]);

  const copy = async (host) => {
    try {
      await navigator.clipboard.writeText(host);
      setCopied(host);
    } catch {
      // буфер недоступен (http / iframe без разрешения) — тихо молчим
    }
  };

  return (
    <section
      id="domains"
      className="mx-auto w-full max-w-6xl px-4 pb-24 pt-8 sm:px-6"
    >
      <div className="mb-8 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2 border-t border-dashed border-line pt-4">
        <h2 className="font-pixel text-base leading-none sm:text-lg">
          <PixelText text="domain collection" as="span" step={20} />
        </h2>
        <span className="shrink-0 text-[10px] uppercase tracking-widest text-mute">
          {String(profile.domains.length).padStart(2, "0")} HOSTS
        </span>
      </div>

      <ul className="grid gap-px border border-line bg-line sm:grid-cols-2">
        {profile.domains.map((host, i) => {
          const [name, tld] = split(host);
          const isCopied = copied === host;
          return (
            <li key={host}>
              <button
                type="button"
                onClick={() => copy(host)}
                aria-label={`Скопировать ${host}`}
                className="group flex w-full items-center gap-4 bg-ink px-4 py-4 text-left text-xs tracking-widest text-mute outline-none transition-colors duration-300 hover:bg-paper hover:text-ink focus-visible:bg-paper focus-visible:text-ink"
              >
                <span className="shrink-0 text-[10px] opacity-70">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <span className="truncate font-pixel text-sm normal-case leading-none tracking-normal text-paper group-hover:text-ink">
                  {name}
                  <span className="text-mute group-hover:text-ink">{tld}</span>
                </span>

                <span
                  className={
                    "ml-auto shrink-0 whitespace-nowrap text-[10px] uppercase transition-opacity duration-300 " +
                    (isCopied ? "opacity-100" : "opacity-0 group-hover:opacity-100")
                  }
                >
                  {isCopied ? "copied ✓" : "copy"}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <div aria-live="polite" className="sr-only">
        {copied && `${copied} скопирован в буфер обмена`}
      </div>
    </section>
  );
}
