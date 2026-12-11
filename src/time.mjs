// Живое время хозяина страницы. Смещение фиксируем сами (UTC+5), а не берём часовой
// пояс машины гостя: так время честное, у кого бы страница ни открылась.

export const TZ_LABEL = "UTC+5";
const OFFSET_MS = 5 * 60 * 60 * 1000;

const p = (n) => String(n).padStart(2, "0");

export function stamp(d = new Date()) {
  const u = new Date(d.getTime() + OFFSET_MS);
  return {
    time: `${p(u.getUTCHours())}:${p(u.getUTCMinutes())}:${p(u.getUTCSeconds())}`,
    date: `${p(u.getUTCDate())}.${p(u.getUTCMonth() + 1)}.${u.getUTCFullYear()}`,
    year: u.getUTCFullYear(),
  };
}
