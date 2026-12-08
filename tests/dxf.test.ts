import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { analyzeDxf } from "../src/core/dxf";

const load = (name: string) => readFileSync(`tests/fixtures/${name}`, "utf8");

describe("analyzeDxf", () => {
  it("прямоугольник 100×50: длина реза 0,3 м, площадь 0,005 м², без отверстий", () => {
    const g = analyzeDxf(load("simple-plate.dxf"));
    expect(g.cutLengthM).toBeCloseTo(0.3, 4);
    expect(g.areaM2).toBeCloseTo(0.005, 5);
    expect(g.holesAreaM2).toBeCloseTo(0, 6);
    expect(g.holes).toEqual([]);
    expect(g.boundsMm).toEqual({ w: 100, h: 50 });
    // предпросмотр: 4 отрезка внешнего контура
    expect(g.preview.segs).toHaveLength(4);
  });

  it("пластина с 2 отверстиями Ø10: резка включает контуры отверстий, площадь вычтена", () => {
    const g = analyzeDxf(load("plate-with-holes.dxf"));
    // 0.3 + 2 × 2π×0.005 = 0.36283…
    expect(g.cutLengthM).toBeCloseTo(0.3 + 2 * 2 * Math.PI * 0.005, 4);
    expect(g.holesAreaM2).toBeCloseTo(2 * Math.PI * 0.005 ** 2, 7);
    expect(g.holes).toEqual([{ d: 10, n: 2 }]);
    expect(g.areaM2).toBeCloseTo(0.005, 5);
  });

  it("пустой DXF — нули, без исключения", () => {
    const g = analyzeDxf("0\nSECTION\n2\nENTITIES\n0\nENDSEC\n0\nEOF\n");
    expect(g.cutLengthM).toBe(0);
    expect(g.areaM2).toBe(0);
    expect(g.holes).toEqual([]);
  });

  it("LWPOLYLINE замкнутый прямоугольник 100×50 — как из AutoCAD", () => {
    const g = analyzeDxf(load("lw-rect.dxf"));
    expect(g.cutLengthM).toBeCloseTo(0.3, 4);
    expect(g.areaM2).toBeCloseTo(0.005, 5);
    expect(g.boundsMm).toEqual({ w: 100, h: 50 });
  });

  it("ARC 0..180° r=15 — длина π×15, габариты учтены", () => {
    const g = analyzeDxf(load("arc-half.dxf"));
    expect(g.cutLengthM).toBeCloseTo((Math.PI * 15) / 1000, 3);
    expect(g.boundsMm.w).toBeCloseTo(30, 1);
  });

  it("битый файл — понятное исключение", () => {
    expect(() => analyzeDxf("мусор")).toThrow();
  });
});
