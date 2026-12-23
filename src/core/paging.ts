/** Русское склонение по числу: plural(5, "толщина", "толщины", "толщин") → «толщин» */
export function plural(n: number, one: string, few: string, many: string): string {
  const mod10 = Math.abs(n) % 10;
  const mod100 = Math.abs(n) % 100;
  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
}

/** Границы страницы списка: номер в пределах [0, pageCount), срез [start, end) и число элементов */
export function pageBounds(total: number, page: number, pageSize: number) {
  const size = Math.max(1, Math.floor(pageSize));
  const count = Math.max(0, Math.floor(total));
  const pageCount = Math.max(1, Math.ceil(count / size));
  const safePage = Math.min(Math.max(0, Math.floor(page)), pageCount - 1);
  const start = safePage * size;
  const end = Math.min(start + size, count);
  return { pageCount, page: safePage, start, end };
}
