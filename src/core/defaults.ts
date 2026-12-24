import type { Material, Tariffs, WeldPriceTier } from "./types";

/** Модель ИИ по умолчанию (быстрая, точно читает чертежи) */
export const DEFAULT_MODEL = "gpt-6-luna";

/** Дефолтная (синтетическая) таблица цен сварки ₽/м по толщине металла — общая и для новых материалов */
function defaultWeldTiers(): WeldPriceTier[] {
  return [
    { thicknessMm: 1, pricePerMeter: 500 },
    { thicknessMm: 1.5, pricePerMeter: 520 },
    { thicknessMm: 2, pricePerMeter: 560 },
    { thicknessMm: 3, pricePerMeter: 640 },
    { thicknessMm: 4, pricePerMeter: 800 },
    { thicknessMm: 5, pricePerMeter: 1040 },
    { thicknessMm: 6, pricePerMeter: 1360 },
    { thicknessMm: 8, pricePerMeter: 1600 },
    { thicknessMm: 10, pricePerMeter: 1900 },
    { thicknessMm: 12, pricePerMeter: 2200 },
    { thicknessMm: 16, pricePerMeter: 2700 },
    { thicknessMm: 20, pricePerMeter: 3200 },
  ];
}

/**
 * Синтетические дефолтные тарифы (примеры для нового пользователя, не рабочий прайс),
 * редактируются в настройках. Резка и сварка заданы для конкретных толщин (мм),
 * гибка — по полупериметру детали. Наценки операций по умолчанию 0 %.
 */
export function defaultTariffs(): Tariffs {
  return {
    wasteRate: 0.15,
    bendPriceRanges: [
      {
        maxHalfPerimMm: 499,
        tiers: [
          { thicknessMm: 1, priceEach: 25 },
          { thicknessMm: 1.5, priceEach: 28 },
          { thicknessMm: 2, priceEach: 30 },
          { thicknessMm: 3, priceEach: 40 },
          { thicknessMm: 4, priceEach: 50 },
          { thicknessMm: 5, priceEach: 60 },
          { thicknessMm: 6, priceEach: 70 },
          { thicknessMm: 8, priceEach: 90 },
        ],
      },
      {
        maxHalfPerimMm: 1500,
        tiers: [
          { thicknessMm: 1, priceEach: 50 },
          { thicknessMm: 1.5, priceEach: 56 },
          { thicknessMm: 2, priceEach: 60 },
          { thicknessMm: 3, priceEach: 80 },
          { thicknessMm: 4, priceEach: 100 },
          { thicknessMm: 5, priceEach: 120 },
          { thicknessMm: 6, priceEach: 140 },
          { thicknessMm: 8, priceEach: 180 },
        ],
      },
      {
        maxHalfPerimMm: 3000,
        tiers: [
          { thicknessMm: 1, priceEach: 75 },
          { thicknessMm: 1.5, priceEach: 84 },
          { thicknessMm: 2, priceEach: 90 },
          { thicknessMm: 3, priceEach: 120 },
          { thicknessMm: 4, priceEach: 150 },
          { thicknessMm: 5, priceEach: 180 },
          { thicknessMm: 6, priceEach: 210 },
          { thicknessMm: 8, priceEach: 270 },
        ],
      },
    ],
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
    weldPerMeter: 800,
    weldPriceTiers: defaultWeldTiers(),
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
      pierceEach: 10,
      weldPriceTiers: defaultWeldTiers(),
    },
    { id: "09g2s", name: "09Г2С (низколегированная)", density: 7850, pricePerTon: 82000, noZinc: false, pierceEach: 10, weldPriceTiers: defaultWeldTiers() },
    { id: "inox", name: "Нержавейка AISI 304", density: 7900, pricePerTon: 260000, noZinc: true, pierceEach: 15, weldPriceTiers: defaultWeldTiers() },
    { id: "alu", name: "Алюминий АМг", density: 2700, pricePerTon: 320000, noZinc: true, pierceEach: 12, weldPriceTiers: defaultWeldTiers() },
  ];
}

/** Стандартный лист по умолчанию, мм */
export function defaultSheet() {
  return { w: 1250, h: 2500, kerf: 3 };
}
