export type OperationKey = "cut" | "bend" | "weld" | "zinc";

export interface Material {
  id: string;
  name: string;
  /** кг/м³ */
  density: number;
  /** ₽ за тонну — базовая цена (если priceTiers не заданы) */
  pricePerTon: number;
  /** цена за тонну по диапазонам толщины; если не заданы — pricePerTon */
  priceTiers?: PriceTier[];
  noZinc: boolean;
}

export interface RangeCoeff {
  maxMm: number;
  k: number;
}

export interface LegCoeff {
  legMm: number;
  k: number;
}

export interface GapCoeff {
  maxMm: number;
  gapMm: number;
}

export interface PriceTier {
  maxMm: number;
  pricePerTon: number;
}

export interface Tariffs {
  wasteRate: number;
  cutPerMeter: number;
  bendEach: number;
  weldPerMeter: number;
  zincPerTon: number;
  markupPct: number;
  /** ₽ за один прокол (врезку) лазера */
  pierceEach: number;
  /** зазор между деталями на листе по толщине металла */
  gapByThickness: GapCoeff[];
  cutThicknessK: RangeCoeff[];
  weldLegK: LegCoeff[];
}

export interface Weld {
  lengthM: number;
  legMm: number;
}

export interface SmetaInput {
  cutLengthM: number;
  holes: { d: number; n: number }[];
  areaM2: number;
  holesAreaM2: number;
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
