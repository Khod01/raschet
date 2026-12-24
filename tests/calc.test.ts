import { describe, it, expect } from "vitest";
import {
  addPriceTier,
  addTierRow,
  bendBasePrice,
  bendPrice,
  computeSmeta,
  cutBasePrice,
  cutPrice,
  gapFor,
  lookupByKey,
  materialPrice,
  nestOnSheet,
  nextRowValue,
  pierceBasePrice,
  piercePrice,
  removeTierRow,
  sheetMetalBreakdown,
  validateInput,
  weldBasePrice,
  weldPrice,
  withMarkup,
  zincPrice,
} from "../src/core/calc";
import type { Material, OperationKey, SmetaInput, Tariffs } from "../src/core/types";
import { defaultTariffs, defaultMaterials } from "../src/core/defaults";

const steel: Material = {
  id: "st3",
  name: "Ст3",
  density: 7850,
  pricePerTon: 75000,
  noZinc: false,
  pierceEach: 10,
  priceTiers: [
    { thicknessMm: 1, pricePerTon: 80000 },
    { thicknessMm: 1.5, pricePerTon: 80000 },
    { thicknessMm: 2, pricePerTon: 80000 },
    { thicknessMm: 3, pricePerTon: 75000 },
    { thicknessMm: 4, pricePerTon: 75000 },
    { thicknessMm: 5, pricePerTon: 72000 },
    { thicknessMm: 6, pricePerTon: 72000 },
    { thicknessMm: 8, pricePerTon: 72000 },
    { thicknessMm: 10, pricePerTon: 70000 },
    { thicknessMm: 12, pricePerTon: 70000 },
    { thicknessMm: 16, pricePerTon: 70000 },
    { thicknessMm: 20, pricePerTon: 70000 },
  ],
  weldPriceTiers: [
    { thicknessMm: 1, pricePerMeter: 350 },
    { thicknessMm: 3, pricePerMeter: 550 },
    { thicknessMm: 6, pricePerMeter: 950 },
  ],
};
const inox: Material = {
  id: "inox",
  name: "Нержавейка",
  density: 7900,
  pricePerTon: 260000,
  noZinc: true,
  pierceEach: 25,
  weldPriceTiers: [
    { thicknessMm: 1, pricePerMeter: 700 },
    { thicknessMm: 3, pricePerMeter: 1100 },
  ],
};

/** Синтетические тарифы для тестов: свои цены, не совпадающие с рабочими настройками */
const baseTariffs: Tariffs = {
  wasteRate: 0.15,
  bendPriceRanges: [
    {
      maxHalfPerimMm: 499,
      tiers: [
        { thicknessMm: 1, priceEach: 20 },
        { thicknessMm: 3, priceEach: 40 },
        { thicknessMm: 6, priceEach: 70 },
        { thicknessMm: 8, priceEach: 90 },
      ],
    },
    {
      maxHalfPerimMm: 1500,
      tiers: [
        { thicknessMm: 1, priceEach: 30 },
        { thicknessMm: 3, priceEach: 60 },
        { thicknessMm: 6, priceEach: 90 },
        { thicknessMm: 8, priceEach: 120 },
      ],
    },
    {
      maxHalfPerimMm: 3000,
      tiers: [
        { thicknessMm: 1, priceEach: 45 },
        { thicknessMm: 3, priceEach: 90 },
        { thicknessMm: 6, priceEach: 140 },
        { thicknessMm: 8, priceEach: 200 },
      ],
    },
  ],
  weldPerMeter: 800,
  zincPerTon: 36000,
  markupPct: 0,
  cutMarkupPct: 0,
  bendMarkupPct: 0,
  weldMarkupPct: 0,
  zincMarkupPct: 0,
  pierceEach: 10,
  gapByThickness: [
    { thicknessMm: 1, gapMm: 3 },
    { thicknessMm: 1.5, gapMm: 3 },
    { thicknessMm: 2, gapMm: 3 },
    { thicknessMm: 3, gapMm: 5 },
    { thicknessMm: 4, gapMm: 5 },
    { thicknessMm: 5, gapMm: 5 },
    { thicknessMm: 6, gapMm: 5 },
    { thicknessMm: 8, gapMm: 6 },
    { thicknessMm: 10, gapMm: 6 },
    { thicknessMm: 12, gapMm: 6 },
    { thicknessMm: 16, gapMm: 8 },
    { thicknessMm: 20, gapMm: 8 },
  ],
  cutPerMeter: 35,
  cutPriceTiers: [
    { thicknessMm: 1, pricePerMeter: 28 },
    { thicknessMm: 1.5, pricePerMeter: 28 },
    { thicknessMm: 2, pricePerMeter: 28 },
    { thicknessMm: 3, pricePerMeter: 35 },
    { thicknessMm: 4, pricePerMeter: 35 },
    { thicknessMm: 5, pricePerMeter: 35 },
    { thicknessMm: 6, pricePerMeter: 35 },
    { thicknessMm: 8, pricePerMeter: 49 },
    { thicknessMm: 10, pricePerMeter: 49 },
    { thicknessMm: 12, pricePerMeter: 49 },
    { thicknessMm: 16, pricePerMeter: 70 },
    { thicknessMm: 20, pricePerMeter: 70 },
  ],
  weldPriceTiers: [
    { thicknessMm: 1, pricePerMeter: 300 },
    { thicknessMm: 3, pricePerMeter: 500 },
    { thicknessMm: 6, pricePerMeter: 900 },
  ],
};

const baseInput: SmetaInput = {
  areaM2: 0.5,
  holesAreaM2: 0.01,
  cutLengthM: 2,
  holes: [{ d: 10, n: 2 }],
  halfPerimMm: 300,
  thicknessMm: 3,
  bends: 2,
  welds: [{ lengthM: 0.4 }],
  material: steel,
  qty: 1,
  operations: ["cut", "bend", "weld", "zinc"] as OperationKey[],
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
    // резка: 2 м × 35 ₽/м (толщина 3 мм)
    expect(row("cut")).toBeCloseTo(70, 2);
    // гибка: 2 × 40 ₽ (полупериметр 300 мм → диапазон до 499, толщина 3 мм)
    expect(row("bend")).toBeCloseTo(80, 2);
    // сварка: 0.4 м × 550 ₽/м (толщина 3 мм, таблица материала «Ст3»)
    expect(row("weld")).toBeCloseTo(220, 2);
    // цинкование: 11.5395/1000 × 36000
    expect(row("zinc")).toBeCloseTo(415.42, 2);
    expect(r.unitTotal).toBeCloseTo(1780.7, 2);
    expect(r.total).toBeCloseTo(1780.7, 2);
  });

  it("количество 5 умножает итог", () => {
    const r = computeSmeta({ ...baseInput, qty: 5 }, baseTariffs, 0);
    expect(r.total).toBeCloseTo(1780.7 * 5, 2);
  });

  it("количество 0 интерпретируется как 1", () => {
    const r = computeSmeta({ ...baseInput, qty: 0 }, baseTariffs, 0);
    expect(r.total).toBeCloseTo(1780.7, 2);
  });

  it("наценка 10% идёт к полному итогу (работы + металл)", () => {
    const r = computeSmeta(baseInput, baseTariffs, 10);
    expect(r.total).toBeCloseTo(1780.7 * 1.1, 2);
  });

  it("включает только выбранные операции", () => {
    const r = computeSmeta({ ...baseInput, operations: ["cut", "weld"] }, baseTariffs, 0);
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
    expect(r.total).toBeCloseTo(70 + 80 + 220 + 415.42, 2);
  });

  it("врезки: 6 проколов × 10 ₽ добавляются в строку резки", () => {
    const r = computeSmeta({ ...baseInput, piercings: 6 }, baseTariffs, 0);
    expect(r.rows.find((x) => x.key === "cut")!.amount).toBeCloseTo(70 + 60, 2);
  });

  it("цена врезки своя у каждого материала, иначе — общая из тарифов", () => {
    const withOwn = computeSmeta(
      { ...baseInput, material: { ...steel, pierceEach: 25 }, piercings: 4 },
      baseTariffs,
      0,
    );
    expect(withOwn.rows.find((x) => x.key === "cut")!.amount).toBeCloseTo(70 + 100, 2);
    expect(pierceBasePrice(baseTariffs, steel)).toBe(10);
    expect(pierceBasePrice(baseTariffs, inox)).toBe(25);
    expect(pierceBasePrice(baseTariffs, { ...steel, pierceEach: undefined })).toBe(10);
    expect(pierceBasePrice(baseTariffs, null)).toBe(10);
    const withFallback = computeSmeta(
      { ...baseInput, material: { ...steel, pierceEach: undefined }, piercings: 4 },
      baseTariffs,
      0,
    );
    expect(withFallback.rows.find((x) => x.key === "cut")!.amount).toBeCloseTo(70 + 40, 2);
  });

  it("наценка резки применяется сразу к резке и врезке", () => {
    const t = { ...baseTariffs, cutMarkupPct: 10 };
    expect(cutBasePrice(t, 3)).toBe(35);
    expect(cutPrice(t, 3)).toBeCloseTo(38.5, 2);
    expect(piercePrice(t, steel)).toBeCloseTo(11, 2);
    expect(piercePrice(t, inox)).toBeCloseTo(27.5, 2);
    const r = computeSmeta({ ...baseInput, piercings: 6 }, t, 0);
    // 2 × 38.5 + 6 × 11 = 77 + 66 = 143
    expect(r.rows.find((x) => x.key === "cut")!.amount).toBeCloseTo(143, 2);
  });

  it("цена резки по толщине: 15 мм → 70 ₽/м", () => {
    const r = computeSmeta({ ...baseInput, thicknessMm: 15 }, baseTariffs, 0);
    expect(r.rows.find((x) => x.key === "cut")!.amount).toBeCloseTo(2 * 70, 2);
  });

  it("цена металла берётся из таблицы толщин: 10 мм → 70 000 ₽/т", () => {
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

  it("раскладка: панель и смета считают вес листа и металл одинаково (толщина в метрах)", () => {
    // 1250×2500×3 мм: 1,25 × 2,5 × 0,003 × 7850 = 73,59375 кг, а не 73 593,75 кг
    const b = sheetMetalBreakdown({ w: 1250, h: 2500 }, 3, 7850, 75000, 100, 195)!;
    expect(b.sheets).toBe(1);
    expect(b.sheetWeightKg).toBe(73.59);
    expect(b.sheetCost).toBe(5519.53);
    expect(b.metalAmountPerPart).toBe(55.2);
    expect(b.metalTotal).toBe(5520);
    expect(sheetMetalBreakdown({ w: 0, h: 2500 }, 3, 7850, 75000, 100, 195)).toBeNull();
    expect(sheetMetalBreakdown({ w: 1250, h: 2500 }, 3, 7850, 75000, 100, 0)).toBeNull();

    const r = computeSmeta(
      { ...baseInput, qty: 100, partsPerSheet: 195, sheet: { w: 1250, h: 2500 } },
      baseTariffs,
      0,
    );
    expect(r.metalInfo).toEqual({
      sheets: b.sheets,
      partsPerSheet: 195,
      sheetWeightKg: b.sheetWeightKg,
      sheetCost: b.sheetCost,
    });
    expect(r.rows.find((x) => x.key === "metal")!.amount).toBe(b.metalAmountPerPart);
    expect(b.metalTotal).toBe(5520);
  });

  it("гибка: диапазон выбирается по полупериметру детали", () => {
    // толщина 3 мм: до 499 → 40 ₽, 500–1500 → 60 ₽, 1501–3000 → 90 ₽, больше 3000 → тоже 90 ₽
    expect(bendPrice(baseTariffs, 3, 100)).toBe(40);
    expect(bendPrice(baseTariffs, 3, 499)).toBe(40);
    expect(bendPrice(baseTariffs, 3, 500)).toBe(60);
    expect(bendPrice(baseTariffs, 3, 1500)).toBe(60);
    expect(bendPrice(baseTariffs, 3, 1501)).toBe(90);
    expect(bendPrice(baseTariffs, 3, 3000)).toBe(90);
    expect(bendPrice(baseTariffs, 3, 3001)).toBe(90);
    expect(bendPrice(baseTariffs, 3, 9999)).toBe(90);
    // смена полупериметра меняет строку сметы
    const r1 = computeSmeta(baseInput, baseTariffs, 0);
    expect(r1.rows.find((x) => x.key === "bend")!.amount).toBeCloseTo(2 * 40, 2);
    const r2 = computeSmeta({ ...baseInput, halfPerimMm: 800 }, baseTariffs, 0);
    expect(r2.rows.find((x) => x.key === "bend")!.amount).toBeCloseTo(2 * 60, 2);
    const r3 = computeSmeta({ ...baseInput, halfPerimMm: 1600, thicknessMm: 8 }, baseTariffs, 0);
    expect(r3.rows.find((x) => x.key === "bend")!.amount).toBeCloseTo(2 * 200, 2);
  });

  it("гибка: внутри диапазона цена по толщине — точная или ближайшая (при равенстве — большая)", () => {
    // диапазон до 499: толщины 1→20, 3→40, 6→70, 8→90
    expect(bendPrice(baseTariffs, 1, 300)).toBe(20);
    expect(bendPrice(baseTariffs, 2.2, 300)).toBe(40); // ближе к 3
    expect(bendPrice(baseTariffs, 2, 300)).toBe(40); // равноудалено 1 и 3 → 3
    expect(bendPrice(baseTariffs, 4.5, 300)).toBe(70); // равноудалено 3 и 6 → 6
    expect(bendPrice(baseTariffs, 7, 300)).toBe(90); // равноудалено 6 и 8 → 8
    expect(bendPrice(baseTariffs, 100, 300)).toBe(90); // ближе всего 8
    expect(bendPrice(baseTariffs, 100, 800)).toBe(120);
    expect(bendPrice(baseTariffs, 100, 2000)).toBe(200);
    // нет диапазонов — запасная цена bendEach
    expect(bendBasePrice({ ...baseTariffs, bendPriceRanges: [], bendEach: 55 }, 3, 300)).toBe(55);
    expect(bendBasePrice({ ...baseTariffs, bendEach: 44 }, 3, 300)).toBe(40);
    expect(
      bendBasePrice(
        { ...baseTariffs, bendPriceRanges: [{ maxHalfPerimMm: 499, tiers: [] }], bendEach: 44 },
        3,
        300,
      ),
    ).toBe(44);
  });

  it("гибка: строку-диапазон «1,2–1,5 мм» задаём толщиной 1,2 — обе толщины попадают в неё", () => {
    const t: Tariffs = {
      ...baseTariffs,
      bendPriceRanges: [
        {
          maxHalfPerimMm: 499,
          tiers: [
            { thicknessMm: 1, priceEach: 20 },
            { thicknessMm: 1.2, priceEach: 25 },
            { thicknessMm: 2, priceEach: 30 },
          ],
        },
      ],
    };
    expect(bendBasePrice(t, 1, 300)).toBe(20);
    expect(bendBasePrice(t, 1.2, 300)).toBe(25);
    expect(bendBasePrice(t, 1.5, 300)).toBe(25);
    expect(bendBasePrice(t, 2, 300)).toBe(30);
  });

  it("наценка гибки применяется ко всем диапазонам", () => {
    const t = { ...baseTariffs, bendMarkupPct: 15 };
    expect(bendPrice(t, 3, 300)).toBeCloseTo(46, 2);
    expect(bendPrice(t, 3, 800)).toBeCloseTo(69, 2);
    expect(bendPrice(t, 8, 1600)).toBeCloseTo(230, 2);
    const r = computeSmeta(baseInput, t, 0);
    expect(r.rows.find((x) => x.key === "bend")!.amount).toBeCloseTo(2 * 46, 2);
  });

  it("сварка: цена по толщине из таблицы выбранного материала", () => {
    expect(weldBasePrice(baseTariffs, 3, steel)).toBe(550);
    expect(weldBasePrice(baseTariffs, 3, inox)).toBe(1100);
    expect(weldPrice(baseTariffs, 3, steel)).toBe(550);
    // ближайшая толщина: 2 равноудалено 1 и 3 → 3; 4.5 равноудалено 3 и 6 → 6; 100 → 6
    expect(weldPrice(baseTariffs, 2, steel)).toBe(550);
    expect(weldPrice(baseTariffs, 4.5, steel)).toBe(950);
    expect(weldPrice(baseTariffs, 100, steel)).toBe(950);
    expect(weldPrice(baseTariffs, 3, inox)).toBe(1100);
    const rSteel = computeSmeta(baseInput, baseTariffs, 0);
    expect(rSteel.rows.find((x) => x.key === "weld")!.amount).toBeCloseTo(0.4 * 550, 2);
    const rInox = computeSmeta(
      { ...baseInput, material: inox, operations: ["weld"], areaM2: 0, holesAreaM2: 0 },
      baseTariffs,
      0,
    );
    expect(rInox.rows.find((x) => x.key === "weld")!.amount).toBeCloseTo(0.4 * 1100, 2);
  });

  it("сварка: без своей таблицы у материала — общая таблица тарифов, затем базовая цена ₽/м", () => {
    const noOwn: Material = { ...steel, weldPriceTiers: undefined };
    expect(weldBasePrice(baseTariffs, 3, noOwn)).toBe(500);
    expect(weldPrice(baseTariffs, 3, noOwn)).toBe(500);
    expect(weldBasePrice(baseTariffs, 3, null)).toBe(500);
    expect(weldBasePrice({ ...baseTariffs, weldPriceTiers: [] }, 3, noOwn)).toBe(800);
    expect(weldPrice({ ...baseTariffs, weldPriceTiers: [], weldMarkupPct: 10 }, 3, noOwn)).toBeCloseTo(880, 2);
  });

  it("наценка сварки применяется к цене материала", () => {
    const t = { ...baseTariffs, weldMarkupPct: 10 };
    expect(weldPrice(t, 3, steel)).toBeCloseTo(605, 2);
    expect(weldPrice(t, 3, inox)).toBeCloseTo(1210, 2);
    const r = computeSmeta(baseInput, t, 0);
    expect(r.rows.find((x) => x.key === "weld")!.amount).toBeCloseTo(0.4 * 605, 2);
  });

  it("наценка цинкования применяется к цене за тонну", () => {
    const t = { ...baseTariffs, zincMarkupPct: 20 };
    expect(zincPrice(t)).toBeCloseTo(43200, 2);
    const r = computeSmeta(baseInput, t, 0);
    // 11.5395 кг → 0.0115395 т × 43200 = 498.5064 → 498.51
    expect(r.rows.find((x) => x.key === "zinc")!.amount).toBeCloseTo(498.51, 2);
  });

  it("все наценки операций и итоговая наценка считаются вместе", () => {
    const t: Tariffs = {
      ...baseTariffs,
      cutMarkupPct: 10,
      bendMarkupPct: 15,
      weldMarkupPct: 10,
      zincMarkupPct: 20,
    };
    const r = computeSmeta({ ...baseInput, piercings: 6 }, t, 5);
    const row = (key: string) => r.rows.find((x) => x.key === key)!.amount;
    expect(row("metal")).toBeCloseTo(995.28, 2); // металл без наценки операции
    expect(row("cut")).toBeCloseTo(143, 2); // 2×38.5 + 6×11
    expect(row("bend")).toBeCloseTo(92, 2); // 2×46
    expect(row("weld")).toBeCloseTo(242, 2); // 0.4×605
    expect(row("zinc")).toBeCloseTo(498.51, 2); // 415.422×1.2
    expect(r.unitTotal).toBeCloseTo(1970.79, 2);
    expect(r.total).toBeCloseTo(2069.33, 2); // 1970.79 × 1.05
  });

  it("withMarkup: проценты, ноль, битые значения", () => {
    expect(withMarkup(100, 15)).toBeCloseTo(115, 9);
    expect(withMarkup(100, 0)).toBe(100);
    expect(withMarkup(100, undefined)).toBe(100);
    expect(withMarkup(100, Number.NaN)).toBe(100);
    expect(withMarkup(Number.NaN, 10)).toBe(0);
  });

  it("дефолтные таблицы гибки: три диапазона полупериметра, в каждом 8 толщин", () => {
    const d = defaultTariffs();
    expect(d.bendPriceRanges.map((r) => r.maxHalfPerimMm)).toEqual([499, 1500, 3000]);
    for (const r of d.bendPriceRanges) {
      expect(r.tiers.map((t) => t.thicknessMm)).toEqual([1, 1.5, 2, 3, 4, 5, 6, 8]);
      const prices = r.tiers.map((t) => t.priceEach);
      for (let i = 1; i < prices.length; i++) expect(prices[i]).toBeGreaterThan(prices[i - 1]);
    }
    // синтетические дефолты: наценки 0, врезка у каждого материала своя
    expect(d.cutMarkupPct).toBe(0);
    expect(d.bendMarkupPct).toBe(0);
    expect(d.weldMarkupPct).toBe(0);
    expect(d.zincMarkupPct).toBe(0);
    expect(defaultMaterials().every((m) => typeof m.pierceEach === "number")).toBe(true);
    expect(defaultMaterials().every((m) => Array.isArray(m.weldPriceTiers) && m.weldPriceTiers.length > 0)).toBe(true);
  });

  it("толщины нет в таблице — берётся ближайшая, при равенстве — более толстая", () => {
    expect(cutPrice(baseTariffs, 2.2)).toBe(28);
    expect(cutPrice(baseTariffs, 3.4)).toBe(35);
    expect(cutPrice(baseTariffs, 15)).toBe(70);
    expect(cutPrice(baseTariffs, 25)).toBe(70);
    expect(cutPrice({ ...baseTariffs, cutPriceTiers: [] }, 5)).toBe(35);
  });

  it("зазор по толщине — точный и ближайший", () => {
    expect(gapFor(baseTariffs, 3)).toBe(5);
    expect(gapFor(baseTariffs, 10)).toBe(6);
    expect(gapFor(baseTariffs, 7)).toBe(6); // равноудалено 6 и 8 → 8
    expect(gapFor(baseTariffs, 20)).toBe(8);
  });

  it("lookupByKey: точное совпадение, ближайшее, пустая таблица", () => {
    const rows = [
      { thicknessMm: 2, v: 20 },
      { thicknessMm: 6, v: 60 },
    ];
    expect(lookupByKey(rows, "thicknessMm", 6)).toEqual({ thicknessMm: 6, v: 60 });
    expect(lookupByKey(rows, "thicknessMm", 5)).toEqual({ thicknessMm: 6, v: 60 });
    expect(lookupByKey(rows, "thicknessMm", 1)).toEqual({ thicknessMm: 2, v: 20 });
    expect(lookupByKey(rows, "thicknessMm", 4)).toEqual({ thicknessMm: 6, v: 60 }); // равенство → большая толщина
    expect(lookupByKey([], "thicknessMm", 4)).toBeNull();
    expect(lookupByKey(undefined, "thicknessMm", 4)).toBeNull();
  });

  it("цена материала: таблица толщин, иначе базовая цена", () => {
    expect(materialPrice(steel, 5)).toBe(72000);
    expect(materialPrice(steel, 7)).toBe(72000); // равноудалено 6 и 8 — обе 72000
    expect(materialPrice(steel, 14)).toBe(70000); // ближе к 16 (70000), чем к 12 (70000)
    expect(materialPrice(steel, 100)).toBe(70000);
    expect(materialPrice(inox, 5)).toBe(260000);
  });

  it("addTierRow: новая строка — следующая стандартная толщина, цена как у последней", () => {
    const added = addTierRow(
      [
        { thicknessMm: 2, pricePerMeter: 28 },
        { thicknessMm: 6, pricePerMeter: 35 },
      ],
      "thicknessMm",
      [1, 1.5, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20],
    );
    expect(added).toEqual([
      { thicknessMm: 2, pricePerMeter: 28 },
      { thicknessMm: 6, pricePerMeter: 35 },
      { thicknessMm: 8, pricePerMeter: 35 },
    ]);
    // после 20 — нестандартный шаг 21
    expect(nextRowValue([1, 20], [1, 2, 20])).toBe(21);
    expect(nextRowValue([3, 6], [3, 4, 5, 6, 8, 10])).toBe(8);
  });

  it("removeTierRow: удаляет строку, последнюю не трогает", () => {
    const rows = [
      { thicknessMm: 2, pricePerMeter: 28 },
      { thicknessMm: 6, pricePerMeter: 35 },
      { thicknessMm: 10, pricePerMeter: 49 },
    ];
    expect(removeTierRow(rows, 1)).toEqual([
      { thicknessMm: 2, pricePerMeter: 28 },
      { thicknessMm: 10, pricePerMeter: 49 },
    ]);
    expect(removeTierRow([{ thicknessMm: 2, pricePerMeter: 28 }], 0)).toEqual([
      { thicknessMm: 2, pricePerMeter: 28 },
    ]);
  });

  it("addPriceTier: первая строка — 2 мм с базовой ценой, дальше — следующая стандартная толщина", () => {
    expect(addPriceTier(undefined, 75000)).toEqual([{ thicknessMm: 2, pricePerTon: 75000 }]);
    expect(addPriceTier([], 75000)).toEqual([{ thicknessMm: 2, pricePerTon: 75000 }]);
    expect(
      addPriceTier(
        [
          { thicknessMm: 2, pricePerTon: 80000 },
          { thicknessMm: 8, pricePerTon: 72000 },
        ],
        75000,
      ),
    ).toEqual([
      { thicknessMm: 2, pricePerTon: 80000 },
      { thicknessMm: 8, pricePerTon: 72000 },
      { thicknessMm: 10, pricePerTon: 72000 },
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
    // деталь 300×200, лист 1000×700
    const r = nestOnSheet(1000, 700, 300, 200, 0, 0);
    expect(r.count).toBeGreaterThanOrEqual(9);
  });

  it("без листа — старая формула с отходом", () => {
    const r = computeSmeta({ ...baseInput, partsPerSheet: 0, sheet: null }, baseTariffs, 0);
    expect(r.rows.find((x) => x.key === "metal")!.amount).toBeCloseTo(995.28, 1);
    expect(r.metalInfo).toBeNull();
  });
});

describe("validateInput", () => {
  it("толщина 0 — ошибка (резка, гибка, сварка)", () => {
    expect(validateInput({ ...baseInput, thicknessMm: 0 })).toContain("Укажите толщину листа больше 0");
    expect(validateInput({ ...baseInput, operations: ["bend"], thicknessMm: 0 })).toContain(
      "Укажите толщину листа больше 0",
    );
    expect(validateInput({ ...baseInput, operations: ["weld"], thicknessMm: 0 })).toContain(
      "Укажите толщину листа больше 0",
    );
  });

  it("нет материала — ошибка (в том числе для сварки)", () => {
    expect(validateInput({ ...baseInput, material: null })).toContain("Выберите материал");
    expect(validateInput({ ...baseInput, operations: ["weld"], material: null })).toEqual([
      "Выберите материал",
    ]);
  });

  it("вес 0 — ошибка для металла/цинкования", () => {
    expect(validateInput({ ...baseInput, areaM2: 0, holesAreaM2: 0 })).toContain(
      "Укажите вес детали вручную",
    );
  });

  it("без резки DXF и вес не нужны: гибка и сварка с материалом проходят без веса", () => {
    expect(
      validateInput({
        ...baseInput,
        operations: ["bend", "weld"],
        material: null,
        areaM2: 0,
        holesAreaM2: 0,
      }),
    ).toEqual(["Выберите материал"]);
    expect(
      validateInput({
        ...baseInput,
        operations: ["bend", "weld"],
        material: steel,
        areaM2: 0,
        holesAreaM2: 0,
      }),
    ).toEqual([]);
  });

  it("для гибки обязательны и толщина, и полупериметр", () => {
    expect(validateInput({ ...baseInput, operations: ["bend"], thicknessMm: 0 })).toContain(
      "Укажите толщину листа больше 0",
    );
    expect(validateInput({ ...baseInput, operations: ["bend"], halfPerimMm: 0 })).toEqual([
      "Укажите полупериметр детали больше 0",
    ]);
    expect(validateInput({ ...baseInput, operations: ["bend"], halfPerimMm: 500 })).toEqual([]);
  });

  it("для сварки нужна длина хотя бы одного шва", () => {
    expect(validateInput({ ...baseInput, operations: ["weld"], welds: [] })).toEqual([
      "Укажите длину сварных швов в мм",
    ]);
    expect(validateInput({ ...baseInput, operations: ["weld"], welds: [{ lengthM: 0 }] })).toEqual([
      "Укажите длину сварных швов в мм",
    ]);
    expect(validateInput({ ...baseInput, operations: ["weld"], welds: [{ lengthM: 0.3 }] })).toEqual([]);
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
