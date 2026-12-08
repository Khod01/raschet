export type OperationKey = "cut" | "bend" | "weld" | "zinc";

export interface Material {
  id: string;
  name: string;
  /** кг/м³ */
  density: number;
  /** ₽ за тонну */
  pricePerTon: number;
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

export interface Tariffs {
  wasteRate: number;
  cutPerMeter: number;
  bendEach: number;
  weldPerMeter: number;
  zincPerTon: number;
  markupPct: number;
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
}

export interface SmetaRow {
  key: OperationKey | "metal";
  label: string;
  amount: number;
}

export interface SmetaResult {
  rows: SmetaRow[];
  total: number;
  unitTotal: number;
  weightKg: number;
}

export interface DxfGeometry {
  cutLengthM: number;
  holes: { d: number; n: number }[];
  areaM2: number;
  holesAreaM2: number;
  boundsMm: { w: number; h: number };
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
