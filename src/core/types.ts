export type OperationKey = "cut" | "bend" | "weld" | "zinc";

export interface Material {
  id: string;
  name: string;
  /** кг/м³ */
  density: number;
  /** ₽ за тонну — базовая цена (если priceTiers не заданы) */
  pricePerTon: number;
  /** цена за тонну для конкретных толщин; если не заданы — pricePerTon */
  priceTiers?: PriceTier[];
  noZinc: boolean;
  /** цена одного прокола (врезки) лазера для этого материала, ₽/шт; если не задана — tariffs.pierceEach */
  pierceEach?: number;
  /** цена сварки ₽/м по толщине металла для этого материала; если не задана — общая таблица из тарифов */
  weldPriceTiers?: WeldPriceTier[];
}

export interface GapCoeff {
  /** толщина листа, мм */
  thicknessMm: number;
  gapMm: number;
}

export interface PriceTier {
  /** толщина листа, мм */
  thicknessMm: number;
  pricePerTon: number;
}

export interface CutPriceTier {
  /** толщина листа, мм */
  thicknessMm: number;
  /** цена резки ₽/м */
  pricePerMeter: number;
}

/** Цена гибки ₽/гиб для конкретной толщины металла */
export interface BendPriceTier {
  /** толщина листа, мм */
  thicknessMm: number;
  /** цена гибки ₽/гиб */
  priceEach: number;
}

/** Диапазон полупериметра детали (ширина + высота): своя таблица цен по толщинам */
export interface BendRangePrice {
  /** верхняя граница полупериметра включительно, мм */
  maxHalfPerimMm: number;
  /** цены гибки ₽/гиб по толщине металла */
  tiers: BendPriceTier[];
}

/** Фиксированные диапазоны полупериметра для гибки: до 499, 500–1500, свыше 1500 до 3000 мм */
export const BEND_RANGES: { maxHalfPerimMm: number; label: string }[] = [
  { maxHalfPerimMm: 499, label: "до 499 мм" },
  { maxHalfPerimMm: 1500, label: "500–1500 мм" },
  { maxHalfPerimMm: 3000, label: "свыше 1500 до 3000 мм" },
];

export interface WeldPriceTier {
  /** толщина металла, мм */
  thicknessMm: number;
  /** цена сварки ₽/м */
  pricePerMeter: number;
  /** катет шва — справочная подпись строки (например «2–3»), на цену не влияет */
  legLabel?: string;
}

export interface Tariffs {
  wasteRate: number;
  /** базовая цена гибки ₽/гиб (только fallback для очень старых черновиков без bendPriceRanges) */
  bendEach?: number;
  /** цена гибки ₽/гиб по диапазонам полупериметра детали */
  bendPriceRanges: BendRangePrice[];
  zincPerTon: number;
  /** итоговая наценка сметы, % */
  markupPct: number;
  /** наценка операции «Лазерная резка», % — применяется к резу и врезке */
  cutMarkupPct: number;
  /** наценка операции «Гибка», % */
  bendMarkupPct: number;
  /** наценка операции «Сварка», % */
  weldMarkupPct: number;
  /** наценка операции «Цинкование», % */
  zincMarkupPct: number;
  /** ₽ за один прокол (врезку) лазера — запасная цена, если у материала не задана своя */
  pierceEach: number;
  /** зазор между деталями на листе по толщине металла */
  gapByThickness: GapCoeff[];
  /** цена резки ₽/м по толщине (если таблица пуста — cutPerMeter) */
  cutPriceTiers: CutPriceTier[];
  /** базовая цена резки ₽/м (fallback) */
  cutPerMeter: number;
  /** цена сварки ₽/м по толщине металла (если таблица пуста — weldPerMeter) */
  weldPriceTiers: WeldPriceTier[];
  /** базовая цена сварки ₽/м (fallback) */
  weldPerMeter: number;
}

export interface Weld {
  lengthM: number;
  /** катет шва из старых черновиков/PDF; на цену не влияет — она берётся по толщине металла */
  legMm?: number;
}

export interface SmetaInput {
  cutLengthM: number;
  holes: { d: number; n: number }[];
  areaM2: number;
  holesAreaM2: number;
  /** полупериметр детали (ширина + высота по DXF или вручную), мм — по нему цена гибки */
  halfPerimMm: number;
  thicknessMm: number;
  bends: number;
  welds: Weld[];
  material: Material | null;
  qty: number;
  operations: OperationKey[];
  /** металл заказчика (давальческое) — строка металла исключается */
  customerMetal: boolean;
  /** число проколов (врезок) лазера */
  piercings: number;
  /** штук деталей в листе; 0 = раскладка не задана */
  partsPerSheet: number;
  /** размер листа в мм */
  sheet: { w: number; h: number } | null;
  /** вес детали вручную (когда DXF нет, а вес нужен для металла/цинкования) */
  manualWeightKg?: number | null;
}

export interface SmetaRow {
  key: OperationKey | "metal";
  label: string;
  amount: number;
}

export interface MetalInfo {
  sheets: number;
  partsPerSheet: number;
  sheetWeightKg: number;
  sheetCost: number;
}

export interface SmetaResult {
  rows: SmetaRow[];
  total: number;
  unitTotal: number;
  weightKg: number;
  metalInfo: MetalInfo | null;
}

export interface DxfGeometry {
  cutLengthM: number;
  holes: { d: number; n: number }[];
  areaM2: number;
  holesAreaM2: number;
  boundsMm: { w: number; h: number };
  /** число замкнутых контуров = проколов (врезок) лазера */
  contours: number;
  preview: {
    segs: number[][];
    circles: [number, number, number][];
  };
  /** внутренние замкнутые контуры — врезки и пазы (вычтены из веса, добавлены к резу) */
  cutouts: { areaM2: number; wMm: number; hMm: number }[];
}

export interface DrawingData {
  bends: number;
  welds: Weld[];
}

export const round2 = (x: number) => Math.round((x + Number.EPSILON) * 100) / 100;
