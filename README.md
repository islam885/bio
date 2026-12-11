# NOIR PORTFOLIO — Tech-Noir / Brutalism

Одностраничное портфолио: React + Vite + Tailwind CSS + Framer Motion.
Готово к деплою на Vercel (автоопределение Vite-проекта).

## Запуск локально

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # прод-сборка в dist/
npm run preview  # локальный просмотр сборки
```

## Деплой на Vercel

1. Залейте репозиторий на GitHub.
2. В Vercel → New Project → импортируйте репозиторий.
   Фреймворк определится как **Vite**, defaults подходят
   (Build command: `npm run build`, Output: `dist`).
3. Deploy.

## Где менять контент

Все тексты и проекты — в `src/data.mjs`:

- `profile` — имя, роль, почта, соцсети, заголовок hero;
- `works` — массив проектов (поле `shape`: `cube | pyramid | helix | sphere`);
- `stack`, `services` — секции навыков и услуг.

## Стиль

- Палитра: `#000000` фон, `#111111` панели, `#FFFFFF` акценты, `#888888` вторичный текст.
- Шрифты: **Silkscreen** (пиксельные заголовки), **JetBrains Mono** (текст/UI).
- Графика: SVG wireframe-фигуры (`src/components/Wireframe.jsx`), точечные сетки, зерно.
- Анимации: растровое проявление текста по символам, «расшифровка» строк,
  печать терминала, мягкий scroll-reveal, hover-инверсия карточек (`framer-motion`).
  Учтён `prefers-reduced-motion`.
