import { round2, type Material, type MetalInfo, type OperationKey, type SmetaInput, type SmetaResult, type SmetaRow, type Tariffs } from "./types";

/** Цена материала ₽/т с учётом таблицы толщин */
export function materialPrice(material: Material, thicknessMm: number): number {
  if (material.priceTiers?.length) {
    for (const t of material.priceTiers) {
      if (thicknessMm <= t.maxMm) return t.pricePerTon;
    }
  }
  return material.pricePerTon;
}

/** Вес детали, кг: (площадь − отверстия) × толщина × плотность */
export function partWeightKg(input: SmetaInput): number {
  const { areaM2, holesAreaM2, thicknessMm, material } = input;
  if (!material) return 0;
  return (areaM2 - holesAreaM2) * (thicknessMm / 1000) * material.density;
}

function thicknessK(tariffs: Tariffs, thicknessMm: number): number {
  for (const r of tariffs.cutThicknessK) {
    if (thicknessMm <= r.maxMm) return r.k;
  }
  return 1;
}

function legK(tariffs: Tariffs, legMm: number): number {
  for (const r of tariffs.weldLegK) {
    if (legMm <= r.legMm) return r.k;
  }
  return 1;
}

const labels: Record<OperationKey | "metal", string> = {
  metal: "Металл",
  cut: "Лазерная резка",
  bend: "Гибка",
  weld: "Сварка",
  zinc: "Цинкование",
};

/**
 * Детерминированный расчёт сметы в разрезе 1 детали.
 * qty > 1 умножает все строки; наценка — % к полному итогу (работы + металл).
 */
export function computeSmeta(input: SmetaInput, tariffs: Tariffs, markupPct: number): SmetaResult {
  const qty = Math.max(1, Math.round(input.qty) || 1);
  const weightKg = partWeightKg(input);
  const weightTon = weightKg / 1000;
  const ops = new Set<OperationKey>(input.operations);
  if (input.material?.noZinc) ops.delete("zinc");

  const rows: SmetaRow[] = [];

  let metalInfo: MetalInfo | null = null;
  if (!input.customerMetal) {
    const pricePerTon = materialPrice(input.material!, input.thicknessMm);
    let metalAmount: number;
    if (input.partsPerSheet > 0 && input.sheet) {
      // металл по листам: лист цельный, отход не применяется
      const sheetM2 = (input.sheet.w * input.sheet.h) / 1e6;
      const sheetWeightKg = sheetM2 * (input.thicknessMm / 1000) * input.material!.density;
      const sheetCost = round2((sheetWeightKg / 1000) * pricePerTon);
      const sheets = Math.ceil(qty / input.partsPerSheet);
      metalAmount = round2((sheets * sheetCost) / qty);
      metalInfo = {
        sheets,
        partsPerSheet: input.partsPerSheet,
        sheetWeightKg: round2(sheetWeightKg),
        sheetCost,
      };
    } else {
      metalAmount = round2(weightTon * pricePerTon * (1 + tariffs.wasteRate));
    }
    rows.push({ key: "metal", label: labels.metal, amount: metalAmount });
  }

  if (ops.has("cut")) {
    const pierceCost = input.piercings * tariffs.pierceEach;
    rows.push({
      key: "cut",
      label: labels.cut,
      amount: round2(
        input.cutLengthM * tariffs.cutPerMeter * thicknessK(tariffs, input.thicknessMm) +
          pierceCost,
      ),
    });
  }
  if (ops.has("bend")) {
    rows.push({ key: "bend", label: labels.bend, amount: round2(input.bends * tariffs.bendEach) });
  }
  if (ops.has("weld")) {
    const weldSum = input.welds.reduce(
      (sum, w) => sum + w.lengthM * tariffs.weldPerMeter * legK(tariffs, w.legMm),
      0,
    );
    rows.push({ key: "weld", label: labels.weld, amount: round2(weldSum) });
  }
  if (ops.has("zinc")) {
    rows.push({
      key: "zinc",
      label: labels.zinc,
      amount: round2(weightTon * tariffs.zincPerTon),
    });
  }

  const unitTotal = round2(rows.reduce((s, r) => s + r.amount, 0));
  const total = round2(unitTotal * qty * (1 + markupPct / 100));
  return { rows, total, unitTotal, weightKg: round2(weightKg), metalInfo };
}

export function validateInput(input: SmetaInput): string[] {
  const errors: string[] = [];
  if (!input.material) errors.push("Выберите материал");
  if (!(input.thicknessMm > 0)) errors.push("Укажите толщину листа больше 0");
  const w = partWeightKg(input);
  if (!(w > 0)) errors.push("Не найдена геометрия детали в DXF");
  return errors;
}
