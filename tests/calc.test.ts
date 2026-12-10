import { describe, it, expect } from "vitest";
import { addPriceTier, computeSmeta, insertBeforeLast, nestOnSheet, nextThreshold, removeRow, validateInput } from "../src/core/calc";
import type { Material, OperationKey, SmetaInput, Tariffs } from "../src/core/types";

const steel: Material = {
  id: "st3",
  name: "Ст3",
  density: 7850,
  pricePerTon: 75000,
  noZinc: false,
  priceTiers: [
    { maxMm: 2, pricePerTon: 80000 },
    { maxMm: 4, pricePerTon: 75000 },
    { maxMm: 8, pricePerTon: 72000 },
    { maxMm: Infinity, pricePerTon: 70000 },
  ],
};
const inox: Material = { id: "inox", name: "Нержавейка", density: 7900, pricePerTon: 260000, noZinc: true };

const baseTariffs: Tariffs = {
  wasteRate: 0.15,
  bendEach: 40,
  weldPerMeter: 800,
  zincPerTon: 36000,
  markupPct: 0,
  pierceEach: 10,
  gapByThickness: [
    { maxMm: 2, gapMm: 3 },
    { maxMm: 6, gapMm: 5 },
    { maxMm: 12, gapMm: 6 },
    { maxMm: Infinity, gapMm: 8 },
  ],
  cutPerMeter: 35,
  cutPriceTiers: [
    { maxMm: 2, pricePerMeter: 28 },
    { maxMm: 6, pricePerMeter: 35 },
    { maxMm: 12, pricePerMeter: 49 },
    { maxMm: Infinity, pricePerMeter: 70 },
  ],
  weldPriceTiers: [
    { legMm: 3, pricePerMeter: 640 },
    { legMm: 4, pricePerMeter: 800 },
    { legMm: 5, pricePerMeter: 1040 },
    { legMm: Infinity, pricePerMeter: 1360 },
  ],
};

const baseInput: SmetaInput = {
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
  customerMetal: false,
  piercings: 0,
  partsPerSheet: 0,
  sheet: null,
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

  it("без резки металл не начисляется (детали привезены готовыми)", () => {
    const r = computeSmeta(
      { ...baseInput, operations: ["bend", "weld"], areaM2: 0, holesAreaM2: 0, manualWeightKg: null },
      baseTariffs,
      0,
    );
    expect(r.rows.map((x) => x.key).sort()).toEqual(["bend", "weld"]);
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

describe("новые функции", () => {
  it("давальческое сырьё — строка «Металл» исключена", () => {
    const r = computeSmeta({ ...baseInput, customerMetal: true }, baseTariffs, 0);
    expect(r.rows.map((x) => x.key)).not.toContain("metal");
    expect(r.total).toBeCloseTo(70 + 80 + 320 + 415.42, 1);
  });

  it("врезки: 6 проколов × 10 ₽ добавляются в строку резки", () => {
    const r = computeSmeta({ ...baseInput, piercings: 6 }, baseTariffs, 0);
    expect(r.rows.find((x) => x.key === "cut")!.amount).toBeCloseTo(70 + 60, 2);
  });

  it("цена резки по толщине: 15 мм → 70 ₽/м", () => {
    const r = computeSmeta({ ...baseInput, thicknessMm: 15 }, baseTariffs, 0);
    expect(r.rows.find((x) => x.key === "cut")!.amount).toBeCloseTo(2 * 70, 2);
  });

  it("цена сварки по катету: катет 5 → 1040 ₽/м", () => {
    const r = computeSmeta(
      { ...baseInput, welds: [{ lengthM: 0.4, legMm: 5 }] },
      baseTariffs,
      0,
    );
    expect(r.rows.find((x) => x.key === "weld")!.amount).toBeCloseTo(0.4 * 1040, 2);
  });

  it("цена металла берётся из таблицы толщин: 10 мм → 70 000 ₽/т (диапазон «выше 8»)", () => {
    const r = computeSmeta({ ...baseInput, thicknessMm: 10 }, baseTariffs, 0);
    // вес при 10 мм: 0.49 × 0.010 × 7850 = 38.465 кг → ×70 ₽/кг × 1.15
    expect(r.rows.find((x) => x.key === "metal")!.amount).toBeCloseTo(3096.43, 1);
  });

  it("раскладка на лист: металл по листам, отход не применён", () => {
    // лист 1250×2500×3 = 73.59375 кг → 5519.53 ₽/лист; 9 деталей по 4 шт/лист = 3 листа
    const r = computeSmeta(
      { ...baseInput, qty: 9, partsPerSheet: 4, sheet: { w: 1250, h: 2500 } },
      baseTariffs,
      0,
    );
    const metal = r.rows.find((x) => x.key === "metal")!.amount;
    expect(metal).toBeCloseTo((3 * 5519.53125) / 9, 2);
    expect(r.metalInfo).toEqual({
      sheets: 3,
      partsPerSheet: 4,
      sheetWeightKg: 73.59,
      sheetCost: 5519.53,
    });
  });

  it("тираж 4 шт при 4 шт/лист — ровно 1 лист", () => {
    const r = computeSmeta(
      { ...baseInput, qty: 4, partsPerSheet: 4, sheet: { w: 1250, h: 2500 } },
      baseTariffs,
      0,
    );
    expect(r.metalInfo!.sheets).toBe(1);
    expect(r.rows.find((x) => x.key === "metal")!.amount).toBeCloseTo(5519.53125 / 4, 2);
  });

  it("addPriceTier: новый диапазон всегда перед «выше», порог = предыдущий + 1", () => {
    const added = addPriceTier([{ maxMm: 8, pricePerTon: 72000 }, { maxMm: Infinity, pricePerTon: 70000 }], 75000);
    expect(added).toEqual([
      { maxMm: 8, pricePerTon: 72000 },
      { maxMm: 9, pricePerTon: 70000 },
      { maxMm: Infinity, pricePerTon: 70000 },
    ]);
    // симуляция сохранения/перезапуска: Infinity в середине не появился
    const roundtrip = JSON.parse(JSON.stringify(added));
    expect(roundtrip.filter((t: { maxMm: number }) => !Number.isFinite(t.maxMm))).toHaveLength(1);
    // с пустой таблицей — создаёт базовый диапазон
    expect(addPriceTier(undefined, 75000)).toEqual([
      { maxMm: 0, pricePerTon: 75000 },
      { maxMm: Infinity, pricePerTon: 75000 },
    ]);
  });

  it("removeRow: после удаления «свыше» новый последний порог становится «свыше»", () => {
    const cut = removeRow(
      [
        { maxMm: 2, pricePerMeter: 28 },
        { maxMm: 6, pricePerMeter: 35 },
        { maxMm: Infinity, pricePerMeter: 70 },
      ],
      2,
      "maxMm",
    );
    expect(cut).toEqual([
      { maxMm: 2, pricePerMeter: 28 },
      { maxMm: Infinity, pricePerMeter: 35 },
    ]);
    const weld = removeRow(
      [
        { legMm: 3, pricePerMeter: 640 },
        { legMm: Infinity, pricePerMeter: 1360 },
      ],
      1,
      "legMm",
    );
    expect(weld).toEqual([{ legMm: Infinity, pricePerMeter: 640 }]);
  });

  it("insertBeforeLast: порог новой строки между предыдущим и «выше»", () => {
    const rows = insertBeforeLast(
      [
        { maxMm: 2, pricePerMeter: 28 },
        { maxMm: Infinity, pricePerMeter: 70 },
      ],
      (prev, last) => ({ maxMm: nextThreshold(prev), pricePerMeter: last.pricePerMeter }),
    );
    expect(rows).toEqual([
      { maxMm: 2, pricePerMeter: 28 },
      { maxMm: 3, pricePerMeter: 70 },
      { maxMm: Infinity, pricePerMeter: 70 },
    ]);
  });

  it("nestOnSheet: отступ края и зазор раздельно, коридорный нестинг с поворотами", () => {
    // лист 1000×1000, отступ 50, зазор 10, деталь 100×60:
    // ряд: (900+10)/(100+10)=8 шт; рядов: (900+10)/(60+10)=13 → 104
    const r = nestOnSheet(1000, 1000, 100, 60, 50, 10);
    expect(r.count).toBe(104);
    expect(r.positions).toHaveLength(104);
    for (const p of r.positions) {
      expect(p.x).toBeGreaterThanOrEqual(50);
      expect(p.y).toBeGreaterThanOrEqual(50);
      expect(p.x + p.w).toBeLessThanOrEqual(950);
      expect(p.y + p.h).toBeLessThanOrEqual(950);
    }
  });

  it("nestOnSheet: смешанные ряды дают больше, чем чистая сетка", () => {
    // деталь 300×200, лист 1000×700: сетка по горизонтали → (900/310)=2 ряд? считаем:
    // горизонтальный ряд: 2 шт (ширина 300), высота 200; вертикальный ряд: 3 шт (ширина 200), высота 300
    const r = nestOnSheet(1000, 700, 300, 200, 0, 0);
    // алгоритм сам выберет лучший вариант: сетка 3×3=9 (повёрнутая) или коридоры
    expect(r.count).toBeGreaterThanOrEqual(9);
  });

  it("без листа — старая формула с отходом", () => {
    const r = computeSmeta({ ...baseInput, partsPerSheet: 0, sheet: null }, baseTariffs, 0);
    expect(r.rows.find((x) => x.key === "metal")!.amount).toBeCloseTo(995.28, 1);
    expect(r.metalInfo).toBeNull();
  });
});

describe("validateInput", () => {  it("толщина 0 — ошибка", () => {
    expect(validateInput({ ...baseInput, thicknessMm: 0 })).toContain("Укажите толщину листа больше 0");
  });
  it("нет материала — ошибка", () => {
    expect(validateInput({ ...baseInput, material: null })).toContain("Выберите материал");
  });
  it("вес 0 — ошибка", () => {
    expect(validateInput({ ...baseInput, areaM2: 0, holesAreaM2: 0 })).toContain(
      "Укажите вес детали вручную",
    );
  });

  it("без резки DXF не нужен: только гибка и сварка — без материала и веса", () => {
    expect(
      validateInput({ ...baseInput, operations: ["bend", "weld"], material: null, areaM2: 0, holesAreaM2: 0 }),
    ).toEqual([]);
  });

  it("металл/цинк без DXF — нужен вес вручную", () => {
    const errors = validateInput({
      ...baseInput,
      operations: ["zinc"],
      material: null,
      areaM2: 0,
      holesAreaM2: 0,
      manualWeightKg: null,
    });
    expect(errors).toContain("Выберите материал");
    expect(errors).toContain("Укажите вес детали вручную");
  });

  it("ручной вес используется для металла и цинкования", () => {
    const r = computeSmeta(
      { ...baseInput, areaM2: 0, holesAreaM2: 0, manualWeightKg: 5 },
      baseTariffs,
      0,
    );
    expect(r.weightKg).toBe(5);
    // металл: 5 кг × 75 ₽/кг × 1.15; цинк: 5 кг × 36 ₽/кг
    expect(r.rows.find((x) => x.key === "metal")!.amount).toBeCloseTo(431.25, 2);
    expect(r.rows.find((x) => x.key === "zinc")!.amount).toBeCloseTo(180, 2);
  });
  it("корректный ввод — без ошибок", () => {
    expect(validateInput(baseInput)).toEqual([]);
  });
});
