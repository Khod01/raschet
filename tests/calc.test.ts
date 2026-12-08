import { describe, it, expect } from "vitest";
import { computeSmeta, validateInput } from "../src/core/calc";
import type { Material, OperationKey, Tariffs } from "../src/core/types";

const steel: Material = { id: "st3", name: "Ст3", density: 7850, pricePerTon: 75000, noZinc: false };
const inox: Material = { id: "inox", name: "Нержавейка", density: 7900, pricePerTon: 260000, noZinc: true };

const baseTariffs: Tariffs = {
  wasteRate: 0.15,
  cutPerMeter: 35,
  bendEach: 40,
  weldPerMeter: 800,
  zincPerTon: 36000,
  markupPct: 0,
  cutThicknessK: [
    { maxMm: 2, k: 0.8 },
    { maxMm: 6, k: 1.0 },
    { maxMm: 12, k: 1.4 },
    { maxMm: Infinity, k: 2.0 },
  ],
  weldLegK: [
    { legMm: 3, k: 0.8 },
    { legMm: 4, k: 1.0 },
    { legMm: 5, k: 1.3 },
    { legMm: Infinity, k: 1.7 },
  ],
};

const baseInput = {
  areaM2: 0.5,
  holesAreaM2: 0.01,
  cutLengthM: 2,
  holes: [{ d: 10, n: 2 }],
  thicknessMm: 3,
  bends: 2,
  welds: [{ lengthM: 0.4, legMm: 4 }],
  material: steel,
  qty: 1,
  operations: ["cut", "bend", "weld", "zinc"] as unknown as OperationKey[],
};

describe("computeSmeta", () => {
  it("считает строки по формулам на 1 деталь (вес = (0,5−0,01)×0,003×7850 = 11,5395 кг)", () => {
    const r = computeSmeta(baseInput, baseTariffs, 0);
    const row = (key: string) => r.rows.find((x) => x.key === key)!.amount;
    // металл: 11.5395/1000 × 75000 × 1.15 = 995.281875
    expect(row("metal")).toBeCloseTo(995.28, 2);
    // резка: 2 м × 35 × k(3мм)=1.0
    expect(row("cut")).toBeCloseTo(70, 2);
    // гибка: 2 × 40
    expect(row("bend")).toBeCloseTo(80, 2);
    // сварка: 0.4 × 800 × k(катет 4)=1.0
    expect(row("weld")).toBeCloseTo(320, 2);
    // цинкование: 11.5395/1000 × 36000
    expect(row("zinc")).toBeCloseTo(415.42, 2);
    expect(r.total).toBeCloseTo(1880.70, 1);
    expect(r.unitTotal).toBeCloseTo(1880.70, 1);
  });

  it("количество 5 умножает каждую строку и итог", () => {
    const r = computeSmeta({ ...baseInput, qty: 5 }, baseTariffs, 0);
    expect(r.total).toBeCloseTo(1880.70 * 5, 1);
  });

  it("количество 0 интерпретируется как 1", () => {
    const r = computeSmeta({ ...baseInput, qty: 0 }, baseTariffs, 0);
    expect(r.total).toBeCloseTo(1880.70, 1);
  });

  it("наценка 10% идёт к полному итогу (работы + металл)", () => {
    const r = computeSmeta(baseInput, baseTariffs, 10);
    expect(r.total).toBeCloseTo(1880.703875 * 1.1, 1);
  });

  it("включает только выбранные операции", () => {
    const r = computeSmeta(
      { ...baseInput, operations: ["cut", "weld"] },
      baseTariffs,
      0,
    );
    expect(r.rows.map((x) => x.key).sort()).toEqual(["cut", "metal", "weld"]);
  });

  it("цинкование недоступно для материалов с noZinc", () => {
    const r = computeSmeta(
      { ...baseInput, material: inox, operations: ["cut", "zinc"] },
      baseTariffs,
      0,
    );
    expect(r.rows.map((x) => x.key).sort()).toEqual(["cut", "metal"]);
  });
});

describe("validateInput", () => {
  it("толщина 0 — ошибка", () => {
    expect(validateInput({ ...baseInput, thicknessMm: 0 })).toContain("Укажите толщину листа больше 0");
  });
  it("нет материала — ошибка", () => {
    expect(validateInput({ ...baseInput, material: null })).toContain("Выберите материал");
  });
  it("вес 0 — ошибка", () => {
    expect(validateInput({ ...baseInput, areaM2: 0, holesAreaM2: 0 })).toContain(
      "Не найдена геометрия детали в DXF",
    );
  });
  it("корректный ввод — без ошибок", () => {
    expect(validateInput(baseInput)).toEqual([]);
  });
});
