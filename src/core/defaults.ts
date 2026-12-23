import type { Material, Tariffs } from "./types";

/** Модель ИИ по умолчанию (быстрая, точно читает чертежи) */
export const DEFAULT_MODEL = "gpt-6-luna";

/**
 * Дефолтные тарифы — рыночные ориентиры (декабрь 2026), редактируются в настройках.
 * Цены заданы для конкретных толщин (мм) и катетов (мм) — без диапазонов «до»/«свыше».
 */
export function defaultTariffs(): Tariffs {
  return {
    wasteRate: 0.15,
    bendEach: 40,
    zincPerTon: 36000,
    markupPct: 0,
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
    bendPriceTiers: [
      { thicknessMm: 1, priceEach: 25 },
      { thicknessMm: 1.5, priceEach: 28 },
      { thicknessMm: 2, priceEach: 30 },
      { thicknessMm: 3, priceEach: 40 },
      { thicknessMm: 4, priceEach: 50 },
      { thicknessMm: 5, priceEach: 60 },
      { thicknessMm: 6, priceEach: 70 },
      { thicknessMm: 8, priceEach: 90 },
      { thicknessMm: 10, priceEach: 120 },
      { thicknessMm: 12, priceEach: 150 },
      { thicknessMm: 16, priceEach: 200 },
      { thicknessMm: 20, priceEach: 260 },
    ],
    weldPerMeter: 800,
    weldPriceTiers: [
      { legMm: 3, pricePerMeter: 640 },
      { legMm: 4, pricePerMeter: 800 },
      { legMm: 5, pricePerMeter: 1040 },
      { legMm: 6, pricePerMeter: 1360 },
    ],
  };
}

export function defaultMaterials(): Material[] {
  return [
    {
      id: "st3",
      name: "Ст3 (чёрная)",
      density: 7850,
      pricePerTon: 75000,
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
      noZinc: false,
    },
    { id: "09g2s", name: "09Г2С (низколегированная)", density: 7850, pricePerTon: 82000, noZinc: false },
    { id: "inox", name: "Нержавейка AISI 304", density: 7900, pricePerTon: 260000, noZinc: true },
    { id: "alu", name: "Алюминий АМг", density: 2700, pricePerTon: 320000, noZinc: true },
  ];
}

/** Стандартный лист по умолчанию, мм */
export function defaultSheet() {
  return { w: 1250, h: 2500, kerf: 3 };
}
