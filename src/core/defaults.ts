import type { Material, Tariffs } from "./types";

/** Дефолтные тарифы — рыночные ориентиры (декабрь 2026), редактируются в настройках */
export function defaultTariffs(): Tariffs {
  return {
    wasteRate: 0.15,
    cutPerMeter: 35,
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
