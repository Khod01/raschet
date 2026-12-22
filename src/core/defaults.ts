import type { Material, Tariffs } from "./types";

/** Модель ИИ по умолчанию (бесплатная, доступна в регионе, читает чертежи) */
export const DEFAULT_MODEL = "deepseek-v4.1-flash";

/** Дефолтные тарифы — рыночные ориентиры (декабрь 2026), редактируются в настройках */
export function defaultTariffs(): Tariffs {
  return {
    wasteRate: 0.15,
    bendEach: 40,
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
    weldPerMeter: 800,
    weldPriceTiers: [
      { legMm: 3, pricePerMeter: 640 },
      { legMm: 4, pricePerMeter: 800 },
      { legMm: 5, pricePerMeter: 1040 },
      { legMm: Infinity, pricePerMeter: 1360 },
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
        { maxMm: 2, pricePerTon: 80000 },
        { maxMm: 4, pricePerTon: 75000 },
        { maxMm: 8, pricePerTon: 72000 },
        { maxMm: Infinity, pricePerTon: 70000 },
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
