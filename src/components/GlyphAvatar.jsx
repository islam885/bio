import React from "react";
import { useReducedMotion } from "framer-motion";

// Символьный портрет: картинка собирается символами по яркости, символы вспыхивают
// вразнобой, затем холст плавно перетекает в фото. Клик — пересобрать заново.
//
// Защита от выкачки: canvas и img выключены из pointer-events, картинку нельзя
// протащить мышкой и вызвать по ней контекстное меню. Это «не дать дураку», а не
// настоящая защита: исходник всё равно лежит в /avatar.jpg и виден в сети.

const RAMP = " .:-=+*#%^@"; // плотность символа по яркости пикселя
const GLITCH = "01#@%&*+=-:</>\\";

export default function GlyphAvatar({ src, alt, cols = 48, ms = 1750, onTap }) {
  const reduce = useReducedMotion();
  const canvasRef = React.useRef(null);
  const [showPhoto, setShowPhoto] = React.useState(false);
  const [run, setRun] = React.useState(0);

  React.useEffect(() => {
    if (reduce) {
      setShowPhoto(true);
      return undefined;
    }
    let cancelled = false;
    let raf = 0;
    let settle = 0;
    setShowPhoto(false);

    const img = new Image();
    img.onload = () => {
      if (cancelled || !canvasRef.current) return;
      const canvas = canvasRef.current;
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.round(canvas.offsetWidth * dpr);
      canvas.height = canvas.width; // аватар квадратный
      const W = canvas.width;
      const rows = Math.max(8, Math.round((cols * img.naturalHeight) / img.naturalWidth));

      // Сэмплим фото в маленькую «сетку» и собираем ячейки.
      const off = document.createElement("canvas");
      off.width = cols;
      off.height = rows;
      const octx = off.getContext("2d", { willReadFrequently: true });
      octx.drawImage(img, 0, 0, cols, rows);
      const data = octx.getImageData(0, 0, cols, rows).data;
      const grid = [];
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const j = (y * cols + x) * 4;
          const lum =
            (0.299 * data[j] + 0.587 * data[j + 1] + 0.114 * data[j + 2]) / 255;
          grid.push({
            x,
            y,
            lum,
            ch: RAMP[Math.round(lum * (RAMP.length - 1))],
            at: 250 + Math.pow(Math.random(), 1.4) * (ms - 500), // случайный порядок
          });
        }
      }

      const ctx = canvas.getContext("2d");
      const cw = W / cols;
      const chh = W / rows;
      const fs = Math.min(cw, chh) * 1.55;
      ctx.textBaseline = "top";
      ctx.font = `${fs}px "JetBrains Mono", ui-monospace, monospace`;
      const END = ms;
      const t0 = performance.now();

      const draw = () => {
        const t = performance.now() - t0;
        ctx.clearRect(0, 0, W, W);
        for (const c of grid) {
          if (t >= c.at) {
            const v = Math.round(c.lum * 255);
            ctx.fillStyle = `rgb(${v},${v},${v})`;
            ctx.globalAlpha = Math.min(1, (t - c.at) / 320);
            ctx.fillText(c.ch, c.x * cw, c.y * chh);
          } else if (Math.random() < 0.05) {
            // фоновый «сегментный шум» по ещё не собранным ячейкам
            ctx.fillStyle = "rgb(120,120,120)";
            ctx.globalAlpha = 0.18;
            ctx.fillText(
              GLITCH[(Math.random() * GLITCH.length) | 0],
              c.x * cw,
              c.y * chh
            );
          }
        }
        ctx.globalAlpha = 1;
        if (t < END) raf = requestAnimationFrame(draw);
        else settle = setTimeout(() => setShowPhoto(true), 200);
      };
      raf = requestAnimationFrame(draw);
    };
    img.src = src;

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      clearTimeout(settle);
    };
  }, [src, run, reduce, ms]);

  const tap = () => {
    setRun((r) => r + 1); // пересобрать мозаику
    onTap?.();
  };
  const kill = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  return (
    <div
      className="relative h-full w-full cursor-pointer"
      onClick={tap}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          tap();
        }
      }}
      onContextMenu={kill}
      onMouseDown={(e) => {
        // средняя кнопка — «открыть в новой вкладке»
        if (e.button === 1) kill(e);
      }}
      title="клик — пересобрать и отправить сердечко"
      role="button"
      tabIndex={0}
      aria-label={alt}
    >
      <canvas
        ref={canvasRef}
        aria-hidden
        draggable="false"
        onDragStart={kill}
        onContextMenu={kill}
        className="pointer-events-none absolute inset-0 h-full w-full select-none transition-opacity duration-1000 ease-out"
        style={{ opacity: showPhoto ? 0 : 1 }}
      />
      <img
        src={src}
        alt={alt}
        draggable="false"
        onDragStart={kill}
        onContextMenu={kill}
        className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover grayscale transition-opacity duration-[1200ms] ease-out"
        style={{ opacity: showPhoto ? 1 : 0 }}
      />
      <span className="pointer-events-none absolute bottom-2 right-3 text-[9px] text-mute">
        ASCII_RENDER.{String(run).padStart(2, "0")} ↺
      </span>
    </div>
  );
}
