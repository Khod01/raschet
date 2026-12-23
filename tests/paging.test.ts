import { describe, it, expect } from "vitest";
import { pageBounds, plural } from "../src/core/paging";

describe("plural: русские склонения", () => {
  it("1, 21 → одна", () => {
    expect(plural(1, "толщина", "толщины", "толщин")).toBe("толщина");
    expect(plural(21, "толщина", "толщины", "толщин")).toBe("толщина");
  });
  it("2, 22 → две", () => {
    expect(plural(2, "толщина", "толщины", "толщин")).toBe("толщины");
    expect(plural(22, "толщина", "толщины", "толщин")).toBe("толщины");
  });
  it("0, 5, 11..14 → много", () => {
    for (const n of [0, 5, 11, 12, 13, 14, 25]) {
      expect(plural(n, "толщина", "толщины", "толщин")).toBe("толщин");
    }
  });
  it("катеты и материалы", () => {
    expect(plural(4, "катет", "катета", "катетов")).toBe("катета");
    expect(plural(5, "материал", "материала", "материалов")).toBe("материалов");
  });
});

describe("pageBounds: страницы списков настроек", () => {
  it("0 строк — одна пустая страница, срез пустой", () => {
    expect(pageBounds(0, 0, 6)).toEqual({ pageCount: 1, page: 0, start: 0, end: 0 });
  });
  it("5 строк при размере 4 — две страницы, последняя неполная", () => {
    expect(pageBounds(5, 0, 4)).toEqual({ pageCount: 2, page: 0, start: 0, end: 4 });
    expect(pageBounds(5, 1, 4)).toEqual({ pageCount: 2, page: 1, start: 4, end: 5 });
  });
  it("12 строк по 6 — ровно две полные страницы", () => {
    expect(pageBounds(12, 0, 6)).toEqual({ pageCount: 2, page: 0, start: 0, end: 6 });
    expect(pageBounds(12, 1, 6)).toEqual({ pageCount: 2, page: 1, start: 6, end: 12 });
  });
  it("13 строк по 6 — три страницы, новая строка на последней", () => {
    expect(pageBounds(13, 2, 6)).toEqual({ pageCount: 3, page: 2, start: 12, end: 13 });
  });
  it("номер страницы зажимается в допустимый диапазон (удалили строки на последней странице)", () => {
    // было 13 строк на 3-й странице, осталось 12 → показываем 2-ю страницу
    expect(pageBounds(12, 2, 6)).toEqual({ pageCount: 2, page: 1, start: 6, end: 12 });
    // осталось 7 строк → 2-я страница
    expect(pageBounds(7, 2, 6)).toEqual({ pageCount: 2, page: 1, start: 6, end: 7 });
    // отрицательный номер → первая
    expect(pageBounds(12, -1, 6)).toEqual({ pageCount: 2, page: 0, start: 0, end: 6 });
  });
  it("некорректный размер страницы не ломает диапазон", () => {
    expect(pageBounds(3, 0, 0)).toEqual({ pageCount: 3, page: 0, start: 0, end: 1 });
  });
});
